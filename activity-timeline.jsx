import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useState, useEffect } from "react";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  CreditCard,
  Shield,
  Loader,
  Download,
  ChevronDown,
  ChevronUp,
  FilePlus,
  Package,
} from "lucide-react-native";
import { useLanguage } from "@/utils/language";

export default function ActivityTimelinePage() {
  const insets = useSafeAreaInsets();
  const { t, isRTL } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [actions, setActions] = useState([]);
  const [selectedAction, setSelectedAction] = useState(null);
  const [timelineDetails, setTimelineDetails] = useState(null);
  const [expandedSteps, setExpandedSteps] = useState(new Set());

  useEffect(() => {
    loadActions();
  }, []);

  const loadActions = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "/api/activity-timeline?userId=user123&limit=20",
      );
      if (response.ok) {
        const data = await response.json();
        setActions(data.actions || []);
      }
    } catch (error) {
      console.error("Error loading actions:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadTimelineDetails = async (actionId) => {
    try {
      const response = await fetch(
        `/api/activity-timeline?actionId=${actionId}`,
      );
      if (response.ok) {
        const data = await response.json();
        setTimelineDetails(data);
        setSelectedAction(actionId);
      }
    } catch (error) {
      console.error("Error loading timeline details:", error);
      Alert.alert("خطأ", "فشل تحميل تفاصيل الخط الزمني");
    }
  };

  const toggleStepExpansion = (stepId) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId);
    } else {
      newExpanded.add(stepId);
    }
    setExpandedSteps(newExpanded);
  };

  const getStageIcon = (stage, status) => {
    const color =
      status === "completed"
        ? "#059669"
        : status === "processing"
          ? "#F59E0B"
          : status === "failed"
            ? "#DC2626"
            : "#6B7280";
    const size = 24;

    switch (stage) {
      case "created":
        return <FilePlus size={size} color={color} />;
      case "verification":
        return <Shield size={size} color={color} />;
      case "payment":
        return <CreditCard size={size} color={color} />;
      case "processing":
        return <Loader size={size} color={color} />;
      case "completed":
        return <CheckCircle size={size} color={color} />;
      case "report":
        return <FileText size={size} color={color} />;
      default:
        return <Clock size={size} color={color} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "#059669";
      case "processing":
        return "#F59E0B";
      case "failed":
        return "#DC2626";
      default:
        return "#6B7280";
    }
  };

  const formatDateTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleDownloadReport = async (actionId) => {
    try {
      const response = await fetch(
        `/api/reports/generate-pdf?actionId=${actionId}`,
      );
      if (response.ok) {
        const data = await response.json();
        Alert.alert("نجح", "تم توليد التقرير بنجاح", [
          { text: "حسناً", onPress: () => console.log("Report data:", data) },
        ]);
      }
    } catch (error) {
      Alert.alert("خطأ", "فشل توليد التقرير");
    }
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#F9FAFB",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#059669" />
        <Text style={{ marginTop: 16, fontSize: 16, color: "#6B7280" }}>
          جاري التحميل...
        </Text>
      </View>
    );
  }

  if (selectedAction && timelineDetails) {
    return (
      <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
        <StatusBar style="light" />

        {/* Header */}
        <View
          style={{
            backgroundColor: "#059669",
            paddingTop: insets.top + 20,
            paddingBottom: 24,
            paddingHorizontal: 20,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setSelectedAction(null);
              setTimelineDetails(null);
              setExpandedSteps(new Set());
            }}
            style={{ marginBottom: 12 }}
          >
            <Text style={{ fontSize: 14, color: "#D1FAE5", fontWeight: "500" }}>
              ← رجوع
            </Text>
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#fff",
              marginBottom: 8,
            }}
          >
            الخط الزمني التفصيلي
          </Text>
          <Text style={{ fontSize: 14, color: "#D1FAE5" }}>
            {timelineDetails.action.action_type} -{" "}
            {timelineDetails.action.service_type}
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Timeline Steps */}
          <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
            {timelineDetails.timeline.map((step, index) => (
              <View key={step.id} style={{ marginBottom: 20 }}>
                <View
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: 12,
                    padding: 16,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => toggleStepExpansion(step.id)}
                    style={{
                      flexDirection: isRTL ? "row-reverse" : "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <View
                      style={{
                        flexDirection: isRTL ? "row-reverse" : "row",
                        alignItems: "center",
                        flex: 1,
                      }}
                    >
                      <View
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 24,
                          backgroundColor: `${step.color}15`,
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: isRTL ? 0 : 12,
                          marginLeft: isRTL ? 12 : 0,
                        }}
                      >
                        {getStageIcon(step.stage, step.status)}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: "#111827",
                            marginBottom: 4,
                            textAlign: isRTL ? "right" : "left",
                          }}
                        >
                          {step.title_ar}
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            color: "#6B7280",
                            textAlign: isRTL ? "right" : "left",
                          }}
                        >
                          {formatDateTime(step.timestamp)}
                        </Text>
                      </View>
                    </View>
                    {expandedSteps.has(step.id) ? (
                      <ChevronUp size={20} color="#6B7280" />
                    ) : (
                      <ChevronDown size={20} color="#6B7280" />
                    )}
                  </TouchableOpacity>

                  {/* Expanded Details */}
                  {expandedSteps.has(step.id) && (
                    <View
                      style={{
                        marginTop: 16,
                        paddingTop: 16,
                        borderTopWidth: 1,
                        borderTopColor: "#F3F4F6",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          color: "#374151",
                          marginBottom: 12,
                          textAlign: isRTL ? "right" : "left",
                          lineHeight: 20,
                        }}
                      >
                        {step.description_ar}
                      </Text>

                      {step.details && (
                        <View
                          style={{
                            backgroundColor: "#F9FAFB",
                            borderRadius: 8,
                            padding: 12,
                            marginBottom: 12,
                          }}
                        >
                          {Object.entries(step.details).map(([key, value]) => (
                            <View
                              key={key}
                              style={{
                                flexDirection: isRTL ? "row-reverse" : "row",
                                justifyContent: "space-between",
                                marginBottom: 8,
                              }}
                            >
                              <Text
                                style={{
                                  fontSize: 13,
                                  color: "#6B7280",
                                  textAlign: isRTL ? "right" : "left",
                                }}
                              >
                                {key}:
                              </Text>
                              <Text
                                style={{
                                  fontSize: 13,
                                  color: "#111827",
                                  fontWeight: "500",
                                  textAlign: isRTL ? "left" : "right",
                                }}
                              >
                                {typeof value === "boolean"
                                  ? value
                                    ? "نعم"
                                    : "لا"
                                  : value}
                              </Text>
                            </View>
                          ))}
                        </View>
                      )}

                      {step.action_button && (
                        <TouchableOpacity
                          onPress={() =>
                            handleDownloadReport(timelineDetails.action.id)
                          }
                          style={{
                            backgroundColor: "#3B82F6",
                            borderRadius: 8,
                            padding: 12,
                            flexDirection: isRTL ? "row-reverse" : "row",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Download size={18} color="#fff" />
                          <Text
                            style={{
                              color: "#fff",
                              fontSize: 14,
                              fontWeight: "600",
                              marginLeft: isRTL ? 0 : 8,
                              marginRight: isRTL ? 8 : 0,
                            }}
                          >
                            {step.action_button.label_ar}
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                </View>

                {/* Connection Line */}
                {index < timelineDetails.timeline.length - 1 && (
                  <View
                    style={{
                      width: 2,
                      height: 20,
                      backgroundColor: getStatusColor(step.status),
                      marginLeft: isRTL ? "auto" : 23,
                      marginRight: isRTL ? 23 : "auto",
                      opacity: 0.3,
                    }}
                  />
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <StatusBar style="light" />

      {/* Header */}
      <View
        style={{
          backgroundColor: "#059669",
          paddingTop: insets.top + 20,
          paddingBottom: 24,
          paddingHorizontal: 20,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            color: "#fff",
            marginBottom: 8,
          }}
        >
          الخط الزمني للأنشطة
        </Text>
        <Text style={{ fontSize: 15, color: "#D1FAE5" }}>
          تتبع جميع عملياتك ومعاملاتك
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
          {actions.length === 0 ? (
            <View
              style={{
                backgroundColor: "#fff",
                borderRadius: 12,
                padding: 40,
                alignItems: "center",
              }}
            >
              <Package size={48} color="#D1D5DB" />
              <Text
                style={{
                  fontSize: 16,
                  color: "#6B7280",
                  marginTop: 16,
                  textAlign: "center",
                }}
              >
                لا توجد أنشطة بعد
              </Text>
            </View>
          ) : (
            actions.map((action) => (
              <TouchableOpacity
                key={action.id}
                onPress={() => loadTimelineDetails(action.id)}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 4,
                  elevation: 1,
                }}
              >
                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "600",
                      color: "#111827",
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {action.action_type} - {action.service_type}
                  </Text>
                  <View
                    style={{
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: 12,
                      backgroundColor:
                        action.status === "completed"
                          ? "#D1FAE5"
                          : action.status === "processing"
                            ? "#FEF3C7"
                            : "#FEE2E2",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: "500",
                        color:
                          action.status === "completed"
                            ? "#059669"
                            : action.status === "processing"
                              ? "#F59E0B"
                              : "#DC2626",
                      }}
                    >
                      {action.status === "completed"
                        ? "مكتمل"
                        : action.status === "processing"
                          ? "قيد المعالجة"
                          : "معلق"}
                    </Text>
                  </View>
                </View>

                {/* Progress Bar */}
                <View style={{ marginBottom: 12 }}>
                  <View
                    style={{
                      height: 6,
                      backgroundColor: "#F3F4F6",
                      borderRadius: 3,
                      overflow: "hidden",
                    }}
                  >
                    <View
                      style={{
                        height: "100%",
                        width: `${(action.summary.completed_stages / action.summary.total_stages) * 100}%`,
                        backgroundColor: getStatusColor(action.status),
                        borderRadius: 3,
                      }}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 12,
                      color: "#6B7280",
                      marginTop: 4,
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {action.summary.completed_stages} من{" "}
                    {action.summary.total_stages} مراحل
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: isRTL ? "row-reverse" : "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#6B7280",
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {formatDateTime(action.created_at)}
                  </Text>
                  {action.amount && (
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "600",
                        color: "#059669",
                      }}
                    >
                      {action.amount} ريال
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
