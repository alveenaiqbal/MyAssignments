// App.jsx
import React from 'react';
import { NativeBaseProvider } from 'native-base';
import AppNavigator from "./navigation/AppNavigator";


export default function App (){
  return (
    <NativeBaseProvider>
      <AppNavigator />
    </NativeBaseProvider>
  )
  // export default App;
}
