import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { createBox, createText, useTheme } from '@shopify/restyle';
import { useTranslation } from 'react-i18next';
import { Theme } from '../../ui/theme';
import GradientBox from '../../ui/components/GradientBox';
import QuickAction from '../../ui/components/QuickAction';
import {
  TreePine,
  Tent,
  Users,
  Calendar,
  Gamepad2,
  BookOpen,
  AlertTriangle,
  MessageCircle,
} from 'lucide-react-native';

const Box = createBox<Theme>();
const Text = createText<Theme>();

const HomeScreen = ({ navigation }: any) => {
  const theme = useTheme<Theme>();
  const { t } = useTranslation();

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const quickActions = [
    {
      icon: <Users size={20} color={theme.colors.textWhite} />,
      label: t('actions.children'),
      tab: 'Children', // Route name
      colors: [theme.colors.actionChildrenStart, theme.colors.actionChildrenEnd],
    },
    {
      icon: <Calendar size={20} color={theme.colors.textWhite} />,
      label: t('actions.dailyPlans'),
      tab: 'Schedule',
      colors: [theme.colors.actionPlansStart, theme.colors.actionPlansEnd],
    },
    {
      icon: <MessageCircle size={20} color={theme.colors.textWhite} />,
      label: t('actions.teamChat'),
      tab: 'Chat',
      colors: [theme.colors.actionChatStart, theme.colors.actionChatEnd],
    },
    {
      icon: <Gamepad2 size={20} color={theme.colors.textWhite} />,
      label: t('actions.games'),
      tab: 'Games',
      colors: [theme.colors.actionGamesStart, theme.colors.actionGamesEnd],
    },
    {
      icon: <BookOpen size={20} color={theme.colors.textWhite} />,
      label: t('actions.tips'),
      tab: 'Tips',
      colors: [theme.colors.actionTipsStart, theme.colors.actionTipsEnd],
    },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.mainBackground }}
      contentContainerStyle={{ padding: theme.spacing.m, paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Card */}
      <GradientBox
        colors={[theme.colors.heroStart, theme.colors.heroMid, theme.colors.heroEnd]}
        borderRadius="xl"
        padding="l"
        mb="l"
        style={styles.shadow}
      >
        <Box position="absolute" top={16} right={16} opacity={0.2}>
          <TreePine size={96} color={theme.colors.textWhite} />
        </Box>
        <Box position="absolute" bottom={16} left={16} opacity={0.2}>
          <Tent size={80} color={theme.colors.textWhite} />
        </Box>

        <Box>
          <Box flexDirection="row" mb="m">
            <Box
              backgroundColor="textWhite"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
              borderRadius="xxl"
              px="m"
              py="xs"
            >
              <Text color="textWhite" fontSize={14}>{currentDate}</Text>
            </Box>
          </Box>

          <Text variant="header" color="textWhite" mb="xs">
            {t('home.welcome')}
          </Text>
          <Text color="textWhite" opacity={0.9} mb="l">
            {t('home.subtitle')}
          </Text>

          <Box flexDirection="row">
            <Box
              backgroundColor="textWhite"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
              borderRadius="xxl"
              px="m"
              py="xs"
              flexDirection="row"
              alignItems="center"
              gap="s"
            >
              <Users size={16} color={theme.colors.textWhite} />
              <Text color="textWhite" fontSize={14}>{t('home.campersCount', { count: 48 })}</Text>
            </Box>
          </Box>
        </Box>
      </GradientBox>

      {/* Today's Highlight */}
      <Box mb="l">
        <Text variant="header" fontSize={20} mb="m">{t('home.todaysPlan')}</Text>
        <Box
          backgroundColor="cardPrimaryBackground"
          borderRadius="l"
          p="m"
          flexDirection="row"
          gap="m"
          style={[styles.shadow, { borderWidth: 1, borderColor: theme.colors.border }]}
        >
          <GradientBox
            colors={[theme.colors.actionPlansStart, theme.colors.actionPlansEnd]}
            borderRadius="m"
            style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}
          >
            <Calendar size={24} color={theme.colors.textWhite} />
          </GradientBox>
          <Box flex={1}>
            <Text variant="header" fontSize={18} mb="xs">{t('home.morningAssembly')}</Text>
            <Text color="textSecondary" fontSize={14}>{t('home.morningAssemblyTime')}</Text>
            <Text color="textPrimary" mt="s" fontSize={14}>
              {t('home.morningAssemblyDesc')}
            </Text>
          </Box>
        </Box>
      </Box>

      {/* Quick Actions Grid */}
      <Box mb="l">
        <Text variant="header" fontSize={20} mb="m">{t('home.quickActions')}</Text>
        <Box flexDirection="row" flexWrap="wrap" style={{ marginHorizontal: -6 }}>
          {quickActions.map((action, index) => (
            <Box key={index} width="50%">
              <QuickAction
                label={action.label}
                icon={action.icon}
                gradientColors={action.colors}
                onPress={() => {
                   // Navigate if route exists, else ignore for now
                   if (['Chat', 'Schedule', 'Children'].includes(action.tab)) {
                     navigation.navigate(action.tab);
                   }
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Safety Reminder Card */}
      <Box mb="l">
        <Box
          backgroundColor="warningLight"
          borderRadius="l"
          p="m"
          flexDirection="row"
          gap="m"
          style={{ borderWidth: 1, borderColor: theme.colors.warning }}
        >
          <Box
            width={32}
            height={32}
            borderRadius="s"
            backgroundColor="warning"
            alignItems="center"
            justifyContent="center"
          >
            <AlertTriangle size={20} color={theme.colors.textWhite} />
          </Box>
          <Box flex={1}>
            <Text variant="header" fontSize={16} mb="xs" color="textPrimary">{t('home.safetyReminder')}</Text>
            <Text color="textSecondary" fontSize={14}>
              {t('home.safetyDesc')}
            </Text>
          </Box>
        </Box>
      </Box>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
});

export default HomeScreen;
