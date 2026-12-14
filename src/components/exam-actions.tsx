import { Pressable, StyleSheet, View } from "react-native";
import {
  Search,
  Upload,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react-native";

import { ThemedText } from "@/components/themed-text";

type ExamActionsProps = {
  onFindSchoolExam?: () => void;
  onUploadExam?: () => void;
  onAnalyzeExam?: () => void;
};

const actions = [
  {
    id: "find",
    title: "우리 학교 시험지 찾기",
    description: "학교와 과목별 시험지를 검색해 보세요.",
    icon: Search,
    onPress: "onFindSchoolExam",
  },
  {
    id: "upload",
    title: "시험지 직접 업로드",
    description: "가지고 있는 시험지를 바로 업로드하세요.",
    icon: Upload,
    onPress: "onUploadExam",
  },
  {
    id: "analyze",
    title: "시험지 분석하기",
    description: "시험지의 출제 경향과 전략을 분석하세요.",
    icon: ChartNoAxesCombined,
    onPress: "onAnalyzeExam",
  },
] as const;

export function ExamActions({
  onFindSchoolExam,
  onUploadExam,
  onAnalyzeExam,
}: ExamActionsProps) {
  const handlers = {
    onFindSchoolExam,
    onUploadExam,
    onAnalyzeExam,
  };

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <ThemedText type="subtitle">무엇을 시작할까요?</ThemedText>
        <ThemedText type="small" style={styles.subtitle}>
          시험지를 찾거나 업로드하고 분석해 보세요.
        </ThemedText>
      </View>

      <View style={styles.actions}>
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Pressable
              key={action.id}
              onPress={handlers[action.onPress]}
              style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            >
              <View style={styles.cardTop}>
                <View style={styles.iconContainer}>
                  <Icon size={22} color="#208AEF" strokeWidth={2} />
                </View>

                <ArrowUpRight size={18} color="#9CA3AF" strokeWidth={1.8} />
              </View>

              <View style={styles.cardContent}>
                <ThemedText type="defaultSemiBold">{action.title}</ThemedText>
                <ThemedText type="small" style={styles.description}>
                  {action.description}
                </ThemedText>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 16,
  },
  heading: {
    gap: 5,
  },
  subtitle: {
    color: "#858585",
  },
  actions: {
    gap: 10,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(32,138,239,0.12)",
    borderRadius: 18,
    padding: 17,
    gap: 13,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.99 }],
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(32,138,239,0.09)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardContent: {
    gap: 5,
  },
  description: {
    color: "#858585",
  },
});
