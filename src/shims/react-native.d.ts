import type * as React from 'react';

declare module 'react-native' {
  export type StyleProp<T> = T | T[] | false | null | undefined | ReadonlyArray<StyleProp<T>>;

  export interface ViewStyle {
    [key: string]: any;
  }
  export interface TextStyle {
    [key: string]: any;
  }
  export interface ImageStyle {
    [key: string]: any;
  }

  export type NamedStyles<T> = { [P in keyof T]: ViewStyle | TextStyle | ImageStyle };

  export const StyleSheet: {
    create<T extends NamedStyles<T> | NamedStyles<any>>(styles: T): T;
    flatten<T>(style?: StyleProp<T>): T;
    hairlineWidth: number;
    absoluteFill: ViewStyle;
    absoluteFillObject: ViewStyle;
  };

  export interface LayoutChangeEvent {
    nativeEvent: {
      layout: { x: number; y: number; width: number; height: number };
    };
  }

  export interface NativeSyntheticEvent<T> {
    nativeEvent: T;
  }

  export interface NativeScrollEvent {
    contentOffset: { x: number; y: number };
    contentSize: { width: number; height: number };
    layoutMeasurement: { width: number; height: number };
  }

  export interface CommonProps {
    style?: StyleProp<ViewStyle | TextStyle | ImageStyle>;
    testID?: string;
    accessibilityRole?: string;
    accessibilityLabel?: string;
    accessibilityState?: Record<string, any>;
    children?: React.ReactNode;
    [key: string]: any;
  }

  export const View: React.ComponentType<CommonProps & { onLayout?: (e: LayoutChangeEvent) => void }>;
  export const Text: React.ComponentType<
    CommonProps & { numberOfLines?: number; selectable?: boolean }
  >;
  export const TouchableOpacity: React.ComponentType<
    CommonProps & { onPress?: () => void; disabled?: boolean; activeOpacity?: number; hitSlop?: any }
  >;
  export const Pressable: React.ComponentType<
    CommonProps & { onPress?: () => void; disabled?: boolean; hitSlop?: any }
  >;
  export const ScrollView: React.ComponentType<
    CommonProps & {
      horizontal?: boolean;
      pagingEnabled?: boolean;
      showsHorizontalScrollIndicator?: boolean;
      showsVerticalScrollIndicator?: boolean;
      contentContainerStyle?: StyleProp<ViewStyle>;
      onScroll?: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
      onMomentumScrollEnd?: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
      scrollEventThrottle?: number;
      ref?: React.Ref<any>;
    }
  >;
  export const FlatList: React.ComponentType<any>;
  export const Modal: React.ComponentType<
    CommonProps & {
      visible?: boolean;
      transparent?: boolean;
      animationType?: 'none' | 'slide' | 'fade';
      onRequestClose?: () => void;
    }
  >;
  export const ActivityIndicator: React.ComponentType<
    CommonProps & { size?: 'small' | 'large' | number; color?: string; animating?: boolean }
  >;
  export const Image: React.ComponentType<
    CommonProps & { source: { uri: string } | number; resizeMode?: 'cover' | 'contain' | 'stretch' | 'center' }
  >;
  export const TextInput: React.ComponentType<any>;

  export const StatusBar: React.ComponentType<{
    barStyle?: 'default' | 'light-content' | 'dark-content';
    backgroundColor?: string;
    translucent?: boolean;
  }> & { currentHeight?: number };

  export const Platform: {
    OS: 'web' | 'ios' | 'android' | 'windows' | 'macos';
    select: <T>(specifics: { web?: T; ios?: T; android?: T; default?: T }) => T | undefined;
  };

  export const Dimensions: {
    get: (dim: 'window' | 'screen') => { width: number; height: number; scale: number; fontScale: number };
  };

  export const Animated: any;
  export const Easing: any;
}
