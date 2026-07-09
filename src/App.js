import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import store from './redux/store';
import { AuthService } from './services/authService';

// Screens
import SplashScreen from './screens/SplashScreen';
import MainMenuScreen from './screens/MainMenuScreen';
import AuthScreen from './screens/AuthScreen';
import ModeSelectScreen from './screens/ModeSelectScreen';
import GameSetupScreen from './screens/GameSetupScreen';
import ClassicGameScreen from './screens/ClassicGameScreen';
import StoryModeScreen from './screens/StoryModeScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createStackNavigator();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const unsubscribe = AuthService.onAuthStateChanged((userData) => {
      setUser(userData);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#fff' },
          }}
        >
          {user ? (
            <>
              <Stack.Screen name="MainMenu" component={MainMenuScreen} />
              <Stack.Screen name="ModeSelect" component={ModeSelectScreen} />
              <Stack.Screen name="GameSetup" component={GameSetupScreen} />
              <Stack.Screen name="ClassicGame" component={ClassicGameScreen} />
              <Stack.Screen name="StoryMode" component={StoryModeScreen} />
              <Stack.Screen name="Settings" component={SettingsScreen} />
            </>
          ) : (
            <>
              <Stack.Screen name="Auth" component={AuthScreen} />
              <Stack.Screen name="MainMenu" component={MainMenuScreen} />
              <Stack.Screen name="ModeSelect" component={ModeSelectScreen} />
              <Stack.Screen name="GameSetup" component={GameSetupScreen} />
              <Stack.Screen name="ClassicGame" component={ClassicGameScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;
