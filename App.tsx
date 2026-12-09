import {
    BarcodeScanningResult,
    CameraType,
    CameraView,
    useCameraPermissions,
} from "expo-camera";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [scanResult, setScanResult] = useState<string>("");

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function handleScanResult(input: BarcodeScanningResult) {
    if (input !== undefined) {
      setScanResult(input.data);
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <CameraView
        style={styles.camera}
        facing={facing}
        barcodeScannerSettings={{ barcodeTypes: ["ean13"] }}
        onBarcodeScanned={handleScanResult}
      />
      <View style={styles.buttonContainer}>
          {scanResult !== "" && (
            <View>
              <Text style={styles.scanresult}>{scanResult}</Text>
              <Button title="Clear result" onPress={() => {setScanResult("")}}/>
            </View>
          )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "row",
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  scanresult: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    backgroundColor: "#3232ed99",
    margin: 5,
    padding: 15,
    borderRadius: 15,
  },
});
