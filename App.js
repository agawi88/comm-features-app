import { useState } from 'react';
import { Alert, Button, Image, Platform, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import * as ExpoLocation from 'expo-location';
//import MapView from 'react-native-maps';

let MapView; // declaring variable but don't importing it yet
if (Platform.OS !== 'web') {
  // only require the native map when not on web
  MapView = require('react-native-maps').default;
}

const App = () => {

  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);

  const pickImage = async () => {
    let permissions = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissions?.granted) {
      let result = await ImagePicker.launchImageLibraryAsync();
      if (!result.canceled) setImage(result.assets[0]);
      else setImage(null);
    }
  };

  const takePhoto = async () => {

    let permissions = await ImagePicker.requestCameraPermissionsAsync();
    if (permissions?.granted) {

      let result = await ImagePicker.launchCameraAsync();
      if (!result.canceled) {

        let requestMediaLibraryPermissions = await MediaLibrary.requestPermissionsAsync();
        if (requestMediaLibraryPermissions?.granted)
          await MediaLibrary.saveToLibraryAsync(result.assets[0].uri);
        
        setImage(result.assets[0]);
      } else setImage(null);
    }
  };

  const getLocation = async () => {
    let permissions = await ExpoLocation.requestForegroundPermissionsAsync();
    if (permissions?.granted) {
      const location = await ExpoLocation.getCurrentPositionAsync({});
      setLocation(location);
    } else { 
      Alert.alert("Permission to access location was denied");
      }
    };
  
  return (
    <View style={styles.container}>
      {image && (
        <Image source={{ uri: image.uri }} 
        style={{ width: 200, height: 200 }} />
      )}
      {Platform.OS === 'web' ? (
        <Text>Map preview not supported on web</Text>
      ) : (
      location && (
      <MapView
        style={{width: 300, height: 200}}
        region={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
          }} /> 
        )
      )}
      <Button 
      title= "Pick an image from the library"
      onPress={pickImage}
      />
      <Button 
      title= "Take a photo"
      onPress={takePhoto}
      />
      <Button
      title="Get my location"
      onPress={getLocation} 
      />
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default App;
