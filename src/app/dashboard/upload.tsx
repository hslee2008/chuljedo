import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { router } from "expo-router";
import {
  Calculator,
  Languages,
  BookOpenText,
  Atom,
  Landmark,
  FolderOpen,
  ChevronRight,
  Upload,
  FileText,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PRIMARY = "#208AEF";

const subjects = [
  {
    id: "math",
    title: "수학",
    description: "수학 시험지 및 문제",
    icon: Calculator,
    color: "#208AEF",
    background: "#EAF4FF",
  },
  {
    id: "english",
    title: "영어",
    description: "영어 시험지 및 지문",
    icon: Languages,
    color: "#8B69E8",
    background: "#F1EDFF",
  },
  {
    id: "korean",
    title: "국어",
    description: "국어 시험지 및 지문",
    icon: BookOpenText,
    color: "#E58B45",
    background: "#FFF3E8",
  },
  {
    id: "science",
    title: "과학탐구",
    description: "물리 · 화학 · 생명과학 · 지구과학",
    icon: Atom,
    color: "#21A987",
    background: "#E8F8F2",
  },
  {
    id: "social",
    title: "사회탐구",
    description: "사회 · 역사 · 윤리 · 지리",
    icon: Landmark,
    color: "#E36C86",
    background: "#FFF0F3",
  },
  {
    id: "other",
    title: "기타",
    description: "그 외 과목 및 자료",
    icon: FolderOpen,
    color: "#758398",
    background: "#EFF2F6",
  },
];

export default function UploadScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const [selected, setSelected] = useState<string | null>(null);

  const selectedSubject = subjects.find((subject) => subject.id === selected);

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerIcon}>
              <Upload size={23} color={PRIMARY} strokeWidth={2} />
            </View>

            <Text style={styles.eyebrow}>EXAM UPLOAD</Text>

            <Text style={styles.title}>시험지 업로드</Text>

            <Text style={styles.subtitle}>
              어떤 과목의 시험지를 업로드할까요?{"\n"}
              과목을 선택하고 분석할 시험지를 등록해 보세요.
            </Text>
          </View>

          {/* Subject selection */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>과목 선택</Text>
            <Text style={styles.sectionCaption}>
              {selected ? "1개 선택됨" : "과목을 선택해 주세요"}
            </Text>
          </View>

          <View style={styles.grid}>
            {subjects.map((subject) => {
              const Icon = subject.icon;
              const active = selected === subject.id;

              return (
                <Pressable
                  key={subject.id}
                  onPress={() => setSelected(subject.id)}
                  style={({ pressed }) => [
                    styles.card,
                    {
                      width: isDesktop ? "31.5%" : "47.5%",
                    },
                    active && styles.selectedCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.cardTop}>
                    <View
                      style={[
                        styles.subjectIcon,
                        { backgroundColor: subject.background },
                      ]}
                    >
                      <Icon size={25} color={subject.color} strokeWidth={1.9} />
                    </View>

                    {active && (
                      <View style={styles.check}>
                        <Text style={styles.checkText}>✓</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>{subject.title}</Text>
                    <Text style={styles.cardDescription}>
                      {subject.description}
                    </Text>
                  </View>

                  <View style={styles.cardFooter}>
                    <Text
                      style={[styles.cardAction, active && { color: PRIMARY }]}
                    >
                      {active ? "선택 완료" : "과목 선택"}
                    </Text>
                    <ChevronRight
                      size={16}
                      color={active ? PRIMARY : "#A0A8B5"}
                    />
                  </View>
                </Pressable>
              );
            })}
          </View>

          {/* Upload information */}
          <View style={styles.infoBox}>
            <View style={styles.infoIcon}>
              <FileText size={20} color={PRIMARY} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.infoTitle}>업로드 가능한 파일</Text>
              <Text style={styles.infoDescription}>
                PDF 및 이미지 파일을 이용해 시험지를 등록할 수 있습니다.
              </Text>
            </View>
          </View>

          {/* Bottom action */}
          <Pressable
            disabled={!selected}
            onPress={() => {
              if (!selected) return;

            }}
            style={({ pressed }) => [
              styles.uploadButton,
              !selected && styles.disabledButton,
              pressed && selected && styles.pressedButton,
            ]}
          >
            <Upload size={19} color="#FFFFFF" />
            <Text style={styles.uploadButtonText}>
              {selectedSubject
                ? `${selectedSubject.title} 시험지 업로드`
                : "과목을 선택해 주세요"}
            </Text>
            <ChevronRight size={19} color="#FFFFFF" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFD",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 40,
  },
  content: {
    width: "100%",
    maxWidth: 1000,
  },
  header: {
    marginBottom: 38,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#EAF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: PRIMARY,
    marginBottom: 9,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#182334",
    letterSpacing: -1,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: "#7C8797",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#263447",
  },
  sectionCaption: {
    fontSize: 12,
    color: "#929DAB",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 13,
  },
  card: {
    minHeight: 174,
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    borderWidth: 1.5,
    borderColor: "#EDF0F5",
    padding: 15,
    justifyContent: "space-between",
  },
  selectedCard: {
    borderColor: PRIMARY,
    backgroundColor: "#F5FAFF",
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  subjectIcon: {
    width: 47,
    height: 47,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: PRIMARY,
    justifyContent: "center",
    alignItems: "center",
  },
  checkText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  cardInfo: {
    marginTop: 13,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#263447",
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 11,
    lineHeight: 16,
    color: "#929DAB",
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: "#F0F2F6",
  },
  cardAction: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8A96A6",
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    backgroundColor: "#EEF6FF",
    borderRadius: 15,
    padding: 16,
    marginTop: 25,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#36516F",
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 11,
    lineHeight: 17,
    color: "#71869E",
  },
  uploadButton: {
    marginTop: 22,
    height: 55,
    borderRadius: 15,
    backgroundColor: PRIMARY,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 18,
  },
  disabledButton: {
    backgroundColor: "#B8C9DA",
  },
  pressedButton: {
    opacity: 0.8,
  },
  uploadButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    flex: 1,
    textAlign: "center",
  },
});
