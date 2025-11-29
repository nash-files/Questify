import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Camera } from 'expo-camera';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { analyzeImage } from '../services/gemini';

const CameraScreen = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const cameraRef = useRef<Camera>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current) {
      const options = { quality: 0.5, base64: true };
      const data = await cameraRef.current.takePictureAsync(options);
      setPhoto(data.uri);
      if (data.base64) {
        const result = await analyzeImage(data.base64);
        console.log(result);
      }
    }
  };

  if (hasPermission === null) {
    return <View />;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  if (photo) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photo }} style={styles.preview} />
        <TouchableOpacity onPress={() => setPhoto(null)} style={styles.closeButton}>
          <MaterialCommunityIcons name="close" size={24} color="#0dccf2" />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={Camera.Constants.Type.back} ref={cameraRef}>
        <View style={styles.overlay}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.closeButton}>
              <MaterialCommunityIcons name="close" size={24} color="#0dccf2" />
            </TouchableOpacity>
            <View style={styles.questProgress}>
              <Text style={styles.questProgressText}>QUEST</Text>
              <Text style={styles.questProgressCount}>3/4</Text>
            </View>
          </View>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
            <View style={styles.centerDot} />
          </View>
          <View style={styles.footer}>
            <View style={styles.hintContainer}>
              <View style={styles.hintIconContainer}>
                <MaterialCommunityIcons name="lightbulb-on-outline" size={24} color="#101f22" />
              </View>
              <View>
                <Text style={styles.hintTitle}>AI HINT</Text>
                <Text style={styles.hintText}>Focus on the plant to complete the quest!</Text>
              </View>
            </View>
            <View style={styles.controls}>
              <TouchableOpacity style={styles.controlButton}>
                <MaterialCommunityIcons name="image-multiple-outline" size={30} color="rgba(255, 255, 255, 0.8)" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                <View style={styles.captureButtonInner} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.controlButton}>
                <MaterialCommunityIcons name="camera-flip-outline" size={30} color="rgba(255, 255, 255, 0.8)" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Camera>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  closeButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 20,
    padding: 8,
  },
  questProgress: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 12,
    padding: 8,
  },
  questProgressText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  questProgressCount: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scanFrame: {
    width: 288,
    height: 288,
    alignSelf: 'center',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 64,
    height: 64,
    borderWidth: 4,
    borderColor: '#0dccf2',
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 16,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 16,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 16,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 16,
  },
  centerDot: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(13, 204, 242, 0.8)',
    transform: [{ translateX: -8 }, { translateY: -8 }],
  },
  footer: {
    alignItems: 'center',
  },
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 24,
  },
  hintIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0dccf2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  hintTitle: {
    color: '#0dccf2',
    fontSize: 14,
    fontWeight: 'bold',
  },
  hintText: {
    color: 'white',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 40,
    padding: 8,
    width: '100%',
    maxWidth: 360,
  },
  controlButton: {
    padding: 16,
  },
  captureButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'white',
    borderWidth: 4,
    borderColor: 'black',
  },
  preview: {
    flex: 1,
    resizeMode: 'contain',
  },
});

export default CameraScreen;
