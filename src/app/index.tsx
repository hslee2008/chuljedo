import { router } from "expo-router";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useEffect, useRef } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ExamActions } from "@/components/exam-actions";
import { AnimatedIcon } from "@/components/animated-icon";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { WebBadge } from "@/components/web-badge";
import { Spacing } from "@/constants/theme";

const PHONE_BACKGROUND = require("@/assets/images/phone_background.png");
const DESKTOP_BACKGROUND = require("@/assets/images/desktop_background.png");

function ParallaxBackground({ scrollY }: { scrollY: Animated.Value }) {
  const translateY = scrollY.interpolate({
    inputRange: [0, 1000],
    outputRange: [0, 1000],
    extrapolate: "clamp",
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          overflow: "hidden",
          transform: [{ translateY }],
        },
      ]}
    >
      <Animated.Image
        source={
          useWindowDimensions().width >= 768
            ? DESKTOP_BACKGROUND
            : PHONE_BACKGROUND
        }
        resizeMode="cover"
        style={styles.backgroundImage}
      />
    </Animated.View>
  );
}

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isDesktop = width >= 768;
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={["left", "right"]}>
        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: Platform.OS !== "web" },
          )}
        >
          <View
            style={[
              styles.heroWrapper,
              { minHeight: height - insets.top - insets.bottom - 110 },
            ]}
          >
            <ParallaxBackground scrollY={scrollY} />

            <ThemedView style={styles.heroSection}>
              <AnimatedIcon />

              <View>
                <ThemedText type="title" style={styles.title}>
                  출제도
                </ThemedText>

                <ThemedText>실력을 뛰어넘는 시험지 전략을 찾다</ThemedText>
              </View>
            </ThemedView>
          </View>

          {/* Main actions - Outside Parallax */}
          <ThemedView
            type="backgroundElement"
            style={[
              styles.stepContainer,
              isDesktop && styles.desktopStepContainer,
            ]}
          >
            <ExamActions
              onFindSchoolExam={() => {
                // 학교 시험지 검색 화면으로 이동
              }}
              onUploadExam={() => {
                router.push("/dashboard/upload");
              }}
              onAnalyzeExam={() => {
                // 시험지 분석 화면으로 이동
              }}
            />
          </ThemedView>

          {Platform.OS === "web" && <WebBadge />}
        </Animated.ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },
  safeArea: {
    flex: 1,
    width: "100%",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    gap: 0,
    paddingHorizontal: 0,
    paddingBottom: Spacing.four,
  },
  heroWrapper: {
    width: "100%",
    position: "relative",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: "100%",
    height: "100%",
  },
  heroSection: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
    backgroundColor: "transparent",
  },
  title: {
    textAlign: "center",
  },
  stepContainer: {
    width: "100%",
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  desktopStepContainer: {
    width: "100%",
  },
});
