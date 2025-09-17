import { View, ScrollView, StyleSheet, RefreshControl, BackHandler } from "react-native";
import WebView from "react-native-webview";
import Constants from 'expo-constants';
import { useEffect, useRef, useState } from "react";

export default function Index() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const webviewRef = useRef(null);

  const onRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      if (webviewRef.current) {
        // Reload the WebView
        webviewRef.current.reload();
      }
      setIsRefreshing(false);
    }, 2000); // Simulating a network request
  };

  const handleBackPress = () => {
    if (webviewRef.current && webviewRef.current.canGoBack()) {
      // If WebView can go back, perform the back action
      webviewRef.current.goBack();
      return true;  // Prevent default back button behavior
    }
    return false;  // Allow default back behavior (exit app)
  };


  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    // Cleanup the event listener when the component unmounts
    return () => {
      backHandler.remove();
    };
  }, [])

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flex: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            colors={["#04abffff"]}
            tintColor="#0a74ffff" // Optional: Customize the indicator color
          />
        }
      >
        <WebView
          ref={webviewRef}
          style={{ flex: 1 }}
          source={{ uri: "https://libehede.com" }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Constants.statusBarHeight,
    marginBottom: Constants.statusBarHeight
  },
});