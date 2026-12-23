import { useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import html from './oyun';

const KEY = 'kristal-blok-1', BG = '#131238';

// Kaydı telefonun kalıcı deposunda tut: oyun açılmadan localStorage'a koy, her yazışta geri gönder
const bridge = (saved) => `(function(){try{
  var K=${JSON.stringify(KEY)},s=${JSON.stringify(saved).replace(/</g, '\\u003c')};
  if(s)try{localStorage.setItem(K,s)}catch(e){}
  var set=Storage.prototype.setItem;
  Storage.prototype.setItem=function(k,v){try{set.call(this,k,v)}finally{if(k===K)window.ReactNativeWebView.postMessage(String(v))}};
}catch(e){}})();`;

function Game() {
  const pad = useSafeAreaInsets(), web = useRef(null);
  const [saved, setSaved] = useState(), [run, setRun] = useState(0);
  const last = useRef(null);
  // Oyunun kendi kodundan önce çalışsın diye sayfanın içine yazılır
  const page = useMemo(() => (saved === undefined ? '' : html.replace('<body>', () => '<body><script>' + bridge(saved) + '</script>')), [saved]);
  useEffect(() => { AsyncStorage.getItem(KEY).catch(() => null).then((v) => { last.current = v; setSaved(v); }); }, []);
  useEffect(() => { // Android geri tuşu: oyunu kapatma, duraklat
    const s = BackHandler.addEventListener('hardwareBackPress', () => {
      web.current?.injectJavaScript("window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));true;"); return true;
    });
    return () => s.remove();
  }, []);
  const restart = () => { setSaved(last.current); setRun((n) => n + 1); }; // sistem web görünümünü kapatırsa yeniden aç
  return (
    <View style={{ flex: 1, backgroundColor: BG, paddingTop: pad.top, paddingBottom: pad.bottom }}>
      <StatusBar style="light" />
      {saved !== undefined && (
        <WebView
          key={run} ref={web} style={{ flex: 1, backgroundColor: BG }}
          source={{ html: page, baseUrl: 'https://kristal-blok.localhost/' }} originWhitelist={['*']}
          onMessage={(e) => { last.current = e.nativeEvent.data; AsyncStorage.setItem(KEY, last.current).catch(() => {}); }}
          domStorageEnabled mediaPlaybackRequiresUserAction={false} allowsInlineMediaPlayback
          scrollEnabled={false} bounces={false} overScrollMode="never" textZoom={100} setSupportMultipleWindows={false}
          contentInsetAdjustmentBehavior="never" automaticallyAdjustContentInsets={false}
          onContentProcessDidTerminate={restart} onRenderProcessGone={restart}
        />
      )}
    </View>
  );
}
export default () => <SafeAreaProvider><Game /></SafeAreaProvider>;
