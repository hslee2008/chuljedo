import { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import {
  Search,
  School,
  FileSearch,
  MapPin,
  Check,
  X,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BLUE = "#208AEF";
const NEIS_API_KEY = "c0339c036481471584856a4c11b7d774";

type SchoolInfo = {
  SCHUL_NM: string;
  SD_SCHUL_CODE: string;
  ATPT_OFCDC_ORG_CODE: string;
  ORG_RDNMA: string;
  SCHUL_KND_SC_NM: string;
};

export default function ExamSearchScreen() {
  const [mode, setMode] = useState<"school" | "paper">("school");
  const [query, setQuery] = useState("");

  const [schools, setSchools] = useState<SchoolInfo[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<SchoolInfo | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [grade, setGrade] = useState("1학년");
  const [semester, setSemester] = useState("1학기");
  const [subject, setSubject] = useState("전체");

  // NEIS school search
  useEffect(() => {
    if (mode !== "school" || !query.trim()) {
      setSchools([]);
      setLoading(false);
      setError("");
      return;
    }

    if (selectedSchool?.SCHUL_NM === query.trim()) {
      setSchools([]);
      return;
    }

    let cancelled = false;

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          KEY: NEIS_API_KEY,
          Type: "json",
          pIndex: "1",
          pSize: "20",
          SCHUL_NM: query.trim(),
          SCHUL_KND_SC_NM: "고등학교",
        });

        const response = await fetch(
          `https://open.neis.go.kr/hub/schoolInfo?${params.toString()}`,
        );

        if (!response.ok) {
          throw new Error("학교 정보를 가져오지 못했습니다.");
        }

        const data = await response.json();

        if (cancelled) return;

        const results = data.schoolInfo?.[1]?.row ?? [];

        setSchools(results);
      } catch (err) {
        if (!cancelled) {
          setSchools([]);
          setError("학교 검색 중 오류가 발생했습니다.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [query, mode, selectedSchool]);

  const selectSchool = (school: SchoolInfo) => {
    setSelectedSchool(school);
    setQuery(school.SCHUL_NM);
    setSchools([]);
  };

  const clearSchool = () => {
    setSelectedSchool(null);
    setQuery("");
    setSchools([]);
  };

  const renderOptions = (
    items: string[],
    selected: string,
    onSelect: (value: string) => void,
  ) => (
    <View style={styles.options}>
      {items.map((item) => {
        const active = selected === item;

        return (
          <Pressable
            key={item}
            onPress={() => onSelect(item)}
            style={[styles.option, active && styles.activeOption]}
          >
            <Text
              style={[styles.optionText, active && styles.activeOptionText]}
            >
              {item}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>시험지 찾기</Text>
          <Text style={styles.subtitle}>
            원하는 시험지를 쉽고 빠르게 찾아보세요.
          </Text>
        </View>

        {/* Search mode */}
        <View style={styles.tabs}>
          <Pressable
            onPress={() => {
              setMode("school");
              setQuery("");
              setSelectedSchool(null);
            }}
            style={[styles.tab, mode === "school" && styles.activeTab]}
          >
            <School size={21} color={mode === "school" ? BLUE : "#929BAB"} />
            <Text
              style={[
                styles.tabText,
                mode === "school" && styles.activeTabText,
              ]}
            >
              학교별 검색
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setMode("paper");
              setQuery("");
              setSelectedSchool(null);
              setSchools([]);
            }}
            style={[styles.tab, mode === "paper" && styles.activeTab]}
          >
            <FileSearch size={21} color={mode === "paper" ? BLUE : "#929BAB"} />
            <Text
              style={[styles.tabText, mode === "paper" && styles.activeTabText]}
            >
              시험지 검색
            </Text>
          </Pressable>
        </View>

        {/* Search form */}
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>
            {mode === "school" ? "학교 검색" : "시험지 검색"}
          </Text>

          {/* Search input */}
          <View style={styles.input}>
            <Search size={20} color="#929BAB" />

            <TextInput
              value={query}
              onChangeText={(value) => {
                setQuery(value);
                setSelectedSchool(null);
              }}
              placeholder={
                mode === "school"
                  ? "학교 이름을 입력하세요"
                  : "시험지명, 과목 등을 입력하세요"
              }
              placeholderTextColor="#A0A9B6"
              style={styles.textInput}
              autoCorrect={false}
            />

            {query.length > 0 && (
              <Pressable
                onPress={() => {
                  setQuery("");
                  setSelectedSchool(null);
                }}
              >
                <X size={18} color="#929BAB" />
              </Pressable>
            )}
          </View>

          {/* School search results */}
          {mode === "school" && query.trim().length > 0 && (
            <View style={styles.results}>
              {loading ? (
                <View style={styles.resultMessage}>
                  <ActivityIndicator color={BLUE} />
                  <Text style={styles.resultMessageText}>학교 검색 중...</Text>
                </View>
              ) : error ? (
                <Text style={styles.errorText}>{error}</Text>
              ) : schools.length > 0 ? (
                <>
                  <Text style={styles.resultCount}>
                    검색 결과 {schools.length}개
                  </Text>

                  {schools.map((school) => (
                    <Pressable
                      key={`${school.ATPT_OFCDC_ORG_CODE}-${school.SD_SCHUL_CODE}`}
                      onPress={() => selectSchool(school)}
                      style={styles.schoolResult}
                    >
                      <View style={styles.schoolIcon}>
                        <School size={20} color={BLUE} />
                      </View>

                      <View style={styles.schoolInfo}>
                        <Text style={styles.schoolName}>{school.SCHUL_NM}</Text>

                        <View style={styles.addressRow}>
                          <MapPin size={12} color="#929BAB" />
                          <Text style={styles.schoolAddress} numberOfLines={1}>
                            {school.ORG_RDNMA || "주소 정보 없음"}
                          </Text>
                        </View>
                      </View>

                      <Check size={18} color="#C1CAD5" />
                    </Pressable>
                  ))}
                </>
              ) : (
                <Text style={styles.resultMessageText}>
                  검색 결과가 없습니다.
                </Text>
              )}
            </View>
          )}

          {/* Selected school */}
          {mode === "school" && selectedSchool && (
            <View style={styles.selectedSchool}>
              <View style={styles.selectedIcon}>
                <Check size={18} color="#FFFFFF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.selectedTitle}>
                  {selectedSchool.SCHUL_NM}
                </Text>
                <Text style={styles.selectedDescription}>
                  {selectedSchool.ORG_RDNMA}
                </Text>
              </View>

              <Pressable onPress={clearSchool}>
                <X size={19} color="#8490A0" />
              </Pressable>
            </View>
          )}

          {/* School options */}
          {mode === "school" && (
            <View>
              <Text style={styles.label}>학년</Text>
              {renderOptions(["1학년", "2학년", "3학년"], grade, setGrade)}

              <Text style={[styles.label, { marginTop: 18 }]}>학기</Text>
              {renderOptions(["1학기", "2학기"], semester, setSemester)}
            </View>
          )}

          {/* Paper options */}
          {mode === "paper" && (
            <View>
              <Text style={styles.label}>과목</Text>
              {renderOptions(
                ["전체", "국어", "수학", "영어", "과탐", "사탐"],
                subject,
                setSubject,
              )}
            </View>
          )}

          {/* Search button */}
          <Pressable
            disabled={mode === "school" && !selectedSchool}
            style={[
              styles.searchButton,
              mode === "school" && !selectedSchool && styles.disabledButton,
            ]}
            onPress={() => {
              if (mode === "school" && selectedSchool) {
                console.log({
                  schoolName: selectedSchool.SCHUL_NM,
                  schoolCode: selectedSchool.SD_SCHUL_CODE,
                  educationOfficeCode: selectedSchool.ATPT_OFCDC_ORG_CODE,
                  grade,
                  semester,
                });
              } else if (mode === "paper") {
                console.log({ query, subject });
              }
            }}
          >
            <Search size={18} color="white" />
            <Text style={styles.searchButtonText}>검색하기</Text>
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
    padding: 22,
    paddingTop: 36,
    paddingBottom: 40,
    gap: 25,
  },
  header: {
    gap: 9,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#202C3B",
  },
  subtitle: {
    fontSize: 14,
    color: "#8490A0",
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#EDF1F6",
    padding: 5,
    borderRadius: 15,
    gap: 5,
  },
  tab: {
    flex: 1,
    minHeight: 90,
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    borderRadius: 12,
  },
  activeTab: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#D7E9FC",
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#8994A3",
  },
  activeTabText: {
    color: BLUE,
  },
  searchSection: {
    backgroundColor: "white",
    borderRadius: 19,
    padding: 19,
    gap: 17,
    borderWidth: 1,
    borderColor: "#EDF0F5",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#263447",
  },
  input: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5EAF0",
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: "#263447",
  },
  results: {
    borderWidth: 1,
    borderColor: "#E9EDF3",
    borderRadius: 13,
    overflow: "hidden",
  },
  resultCount: {
    fontSize: 11,
    color: "#929BAB",
    paddingHorizontal: 14,
    paddingTop: 13,
    paddingBottom: 5,
  },
  resultMessage: {
    padding: 20,
    alignItems: "center",
    gap: 10,
  },
  resultMessageText: {
    fontSize: 13,
    color: "#929BAB",
    padding: 15,
    textAlign: "center",
  },
  errorText: {
    color: "#DC5555",
    fontSize: 13,
    padding: 15,
  },
  schoolResult: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    gap: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F2F6",
  },
  schoolIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#EAF4FF",
    alignItems: "center",
    justifyContent: "center",
  },
  schoolInfo: {
    flex: 1,
    gap: 5,
  },
  schoolName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#263447",
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  schoolAddress: {
    flex: 1,
    fontSize: 11,
    color: "#929BAB",
  },
  selectedSchool: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 14,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#BBDDFB",
    backgroundColor: "#F2F8FF",
  },
  selectedIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#263447",
  },
  selectedDescription: {
    fontSize: 11,
    color: "#8490A0",
    marginTop: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#526174",
    marginBottom: 11,
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: "#F2F5F9",
  },
  activeOption: {
    backgroundColor: "#EAF4FF",
    borderWidth: 1,
    borderColor: "#BBDDFB",
  },
  optionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#637185",
  },
  activeOptionText: {
    color: BLUE,
  },
  searchButton: {
    height: 52,
    backgroundColor: BLUE,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 3,
  },
  disabledButton: {
    backgroundColor: "#B8C9DA",
  },
  searchButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "700",
  },
});
