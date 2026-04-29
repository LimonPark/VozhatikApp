import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { createBox, createText } from '@shopify/restyle';
import GradientBox from './GradientBox';
import { Theme } from '../theme';

const Box = createBox<Theme>();
const Text = createText<Theme>();

interface QuickActionProps {
  label: string;
  icon: React.ReactNode;
  gradientColors: string[];
  onPress: () => void;
}

const QuickAction: React.FC<QuickActionProps> = ({ label, icon, gradientColors, onPress }) => {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ flex: 1, margin: 6 }, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}>
      <GradientBox
        colors={gradientColors}
        borderRadius="l"
        padding="m"
        style={styles.shadow}
      >
        <Box flexDirection="column" alignItems="flex-start" gap="s">
          <Box
            width={40}
            height={40}
            borderRadius="m"
            backgroundColor="textWhite"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
            alignItems="center"
            justifyContent="center"
          >
            {icon}
          </Box>
          <Text variant="buttonLabel" mt="s">{label}</Text>
        </Box>
      </GradientBox>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default QuickAction;
