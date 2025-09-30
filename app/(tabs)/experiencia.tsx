// app/experiencia.js
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function ExperienciaScreen() {
  const YT_EMBED = 'https://youtu.be/zW2jqlZSBAo'; 

  return (
    <View style={styles.container}>
      <View style={styles.videoWrapper}>
        <WebView
          style={styles.webview}
          javaScriptEnabled
          domStorageEnabled
          allowsFullscreenVideo
          source={{ uri: `${YT_EMBED}?rel=0&modestbranding=1&playsinline=1` }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center', backgroundColor: '#000' },
  videoWrapper: { width: '100%', aspectRatio: 16 / 9, borderRadius: 12, overflow: 'hidden', alignSelf: 'center', backgroundColor: '#000' },
  webview: { flex: 1, backgroundColor: '#000' },
});
