import { Image } from "expo-image";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const BLUE = "#208AEF";

export default function Team() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Image
                style={styles.image}
                source={require("@/assets/icons/main_trans.png")}
                contentFit="contain"
              />
            </View>

            <ThemedText type="title" style={styles.title}>
              출제도 Chuljedo
            </ThemedText>
          </View>

          {/* 서비스 소개 */}
          <View style={styles.card}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              서비스 소개
            </ThemedText>

            <ThemedText type="default" style={styles.description}>
              출제도는 시험지 분석을 통해 학생들이 자신의 실력을 최대한 발휘할
              수 있는 학습 전략을 찾도록 돕는 서비스입니다. 단순한 점수 확인을
              넘어, 시험지에 담긴 출제 경향과 문제 유형을 데이터 기반으로
              분석하여 보다 효과적인 학습 방향을 제시하는 것을 목표로 합니다.
            </ThemedText>
          </View>

          {/* 프로젝트 정보 */}
          <View style={styles.card}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              프로젝트 정보
            </ThemedText>

            <View style={styles.infoRow}>
              <ThemedText type="small" style={styles.label}>
                프로젝트명
              </ThemedText>
              <ThemedText type="default" style={styles.value}>
                출제도 Chuljedo
              </ThemedText>
            </View>

            <View style={styles.separator} />

            <View style={styles.infoRow}>
              <ThemedText type="small" style={styles.label}>
                시작일
              </ThemedText>
              <ThemedText type="default" style={styles.value}>
                2026년 12월 14일
              </ThemedText>
            </View>
          </View>

          {/* Team */}
          <View style={styles.teamSection}>
            <View style={styles.teamHeader}>
              <View>
                <ThemedText type="subtitle" style={styles.sectionTitle}>
                  팀 구성
                </ThemedText>
              </View>
              <ThemedText style={styles.teamCount}>02</ThemedText>
            </View>

            <View style={styles.memberGrid}>
              <View style={styles.memberCard}>
                <View style={styles.memberTop}>
                  <View style={styles.memberAvatar}>
                    <ThemedText style={styles.avatarText}>이</ThemedText>
                  </View>
                  <View style={styles.roleBadge}>
                    <ThemedText style={styles.roleText}>HEAD</ThemedText>
                  </View>
                </View>

                <View style={styles.memberBottom}>
                  <ThemedText style={styles.memberName}>이현승</ThemedText>
                  <ThemedText style={styles.memberRole}>Developer</ThemedText>
                </View>
              </View>

              <View style={styles.memberCard}>
                <View style={styles.memberTop}>
                  <View style={[styles.memberAvatar, styles.analystAvatar]}>
                    <ThemedText style={styles.avatarText}>정</ThemedText>
                  </View>
                  <View style={[styles.roleBadge, styles.analystBadge]}>
                    <ThemedText
                      style={[styles.roleText, styles.analystRoleText]}
                    >
                      DATA
                    </ThemedText>
                  </View>
                </View>

                <View style={styles.memberBottom}>
                  <ThemedText style={styles.memberName}>정상휘</ThemedText>
                  <ThemedText style={styles.memberRole}>Analyst</ThemedText>
                </View>
              </View>
            </View>
          </View>

          <ThemedText type="small" style={styles.footer}>
            © 2026 CHULJADO. All rights reserved.
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 24,
    gap: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 8,
  },
  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
  },
  card: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: "rgba(128,128,128,0.08)",
    gap: 16,
  },
  sectionTitle: {
    fontWeight: "700",
  },
  description: {
    lineHeight: 25,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  label: {
    opacity: 0.6,
  },
  value: {
    fontWeight: "600",
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(128,128,128,0.25)",
  },
  image: {
    width: 114,
    height: 106.5,
  },

  // Team Section
  teamSection: {
    marginTop: 24,
    gap: 16,
  },
  teamHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  teamDescription: {
    opacity: 0.55,
    marginTop: 4,
  },
  teamCount: {
    fontSize: 24,
    fontWeight: "800",
    color: BLUE,
  },
  memberGrid: {
    flexDirection: "row",
    gap: 12,
  },
  memberCard: {
    flex: 1,
    minWidth: 0,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "rgba(128,128,128,0.08)",
    gap: 22,
  },
  memberTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  memberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
  },
  analystAvatar: {
    backgroundColor: "#7774C9",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },
  roleBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
    backgroundColor: BLUE + "18",
  },
  roleText: {
    color: BLUE,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  analystBadge: {
    backgroundColor: "#7774C918",
  },
  analystRoleText: {
    color: "#7774C9",
  },
  memberBottom: {
    gap: 5,
  },
  memberName: {
    fontSize: 17,
    fontWeight: "800",
  },
  memberRole: {
    fontSize: 12,
    opacity: 0.55,
  },

  // Footer
  footer: {
    textAlign: "center",
    opacity: 0.5,
    marginTop: 12,
  },
});
