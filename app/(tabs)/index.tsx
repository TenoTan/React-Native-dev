import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>

      {/* Title */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Step 1 */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
          Press{' '}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: 'F12',
            })}
          </ThemedText>{' '}
          to open developer tools.
        </ThemedText>
      </ThemedView>

      {/* Step 2 */}
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <ThemedText type="subtitle">Step 2: Explore</ThemedText>
        </Link>

        <ThemedText>
          Tap the Explore tab to learn more about what's included in this starter app.
        </ThemedText>
      </ThemedView>

      {/* Step 3 */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Reset</ThemedText>
        <ThemedText>
          Run <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> for a fresh start.
        </ThemedText>
      </ThemedView>

      {/* ✅ Your Screens */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">My Screens</ThemedText>

        <Link href="/p1">
          <ThemedText>P1</ThemedText>
        </Link>

        <Link href="/p2">
          <ThemedText>P2</ThemedText>
        </Link>

        <Link href="/p3">
          <ThemedText>P3</ThemedText>
        </Link>

        <Link href="/p4">
          <ThemedText>P4</ThemedText>
        </Link>

        <Link href="/q1_profile">
          <ThemedText>Q1 Profile</ThemedText>
        </Link>

        <Link href="/q2_movieForm">
          <ThemedText>Q2 Movie Form</ThemedText>
        </Link>

        <Link href="/q3_responsiveGrid">
          <ThemedText>Q3 Responsive Grid</ThemedText>
        </Link>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 10,
    marginBottom: 12,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});