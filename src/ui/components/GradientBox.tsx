import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { createBox } from '@shopify/restyle';
import { Theme } from '../theme';

const BaseBox = createBox<Theme>();

interface GradientBoxProps extends React.ComponentProps<typeof BaseBox> {
  colors: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  children?: React.ReactNode;
}

const GradientBox = ({ colors, start = { x: 0, y: 0 }, end = { x: 1, y: 1 }, children, ...rest }: GradientBoxProps) => {
  return (
    <BaseBox {...rest} overflow="hidden">
      <LinearGradient
        colors={colors}
        start={start}
        end={end}
        style={{ flex: 1, width: '100%', height: '100%', position: 'absolute' }}
      />
      {children}
    </BaseBox>
  );
};

export default GradientBox;
