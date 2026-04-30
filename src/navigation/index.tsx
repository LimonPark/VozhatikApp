import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, MessageCircle, Calendar, Users } from 'lucide-react-native';
import { useTheme, createBox, createText } from '@shopify/restyle';
import { Theme } from '../ui/theme';
import { useTranslation } from 'react-i18next';
import HomeScreen from '../features/home/HomeScreen';

// Placeholder components for other screens
const Box = createBox<Theme>();
const Text = createText<Theme>();

const PlaceholderScreen = ({ name }: { name: string }) => {
  const theme = useTheme<Theme>();
  return (
    <Box flex={1} alignItems="center" justifyContent="center" backgroundColor="mainBackground">
      <Text variant="header">{name} Screen</Text>
    </Box>
  );
};

const ChatScreen = () => <PlaceholderScreen name="Chat" />;
const ScheduleScreen = () => <PlaceholderScreen name="Schedule" />;
const TeamScreen = () => <PlaceholderScreen name="Team" />;

const Tab = createBottomTabNavigator();

const MainNavigator = () => {
  const theme = useTheme<Theme>();
  const { t } = useTranslation();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            switch (route.name) {
              case 'Home':
                return <Home size={size} color={color} />;
              case 'Chat':
                return <MessageCircle size={size} color={color} />;
              case 'Schedule':
                return <Calendar size={size} color={color} />;
              case 'Team':
                return <Users size={size} color={color} />;
              default:
                return null;
            }
          },
          tabBarActiveTintColor: theme.colors.accent,
          tabBarInactiveTintColor: theme.colors.textSecondary,
          tabBarStyle: {
            backgroundColor: theme.colors.cardPrimaryBackground,
            borderTopColor: theme.colors.border,
            borderTopWidth: 1,
            elevation: 0,
            shadowOpacity: 0,
            paddingTop: 8,
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: t('navigation.home') }} />
        <Tab.Screen name="Chat" component={ChatScreen} options={{ tabBarLabel: t('navigation.chat') }} />
        <Tab.Screen name="Schedule" component={ScheduleScreen} options={{ tabBarLabel: t('navigation.schedule') }} />
        <Tab.Screen name="Team" component={TeamScreen} options={{ tabBarLabel: t('navigation.profile') }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;
