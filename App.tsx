import React, { useEffect } from 'react';
import { View, Text } from 'react-native';

import {
  requestUserPermission,
  notificationListener,
  requestNotificationPermission,
} from './src/utils/NotificationHelper';

const App: React.FC = () => {
  useEffect(() => {
    requestNotificationPermission();
    requestUserPermission();
    notificationListener();
    const unsubscribe = notificationListener();
    return () => {
      unsubscribe?.();
    };
  }, []);

  return (
    <View>
      <Text>App</Text>
    </View>
  );
};

export default App;
