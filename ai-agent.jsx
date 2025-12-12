import { View, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useLanguage } from "@/utils/language";
import { useAIAgent } from "../../hooks/useAIAgent";
import { LoadingState } from "@/components/AIAgent/LoadingState";
import { PageHeader } from "@/components/AIAgent/PageHeader";
import { AgentStatusCard } from "@/components/AIAgent/AgentStatusCard";
import { DelegationSetupButtons } from "@/components/AIAgent/DelegationSetupButtons";
import { ActiveDelegations } from "@/components/AIAgent/ActiveDelegations";
import { SmartSuggestions } from "@/components/AIAgent/SmartSuggestions";
import { AICapabilities } from "@/components/AIAgent/AICapabilities";
import { RecentActivity } from "@/components/AIAgent/RecentActivity";

// Placeholder for suggestions - this would come from an API in a real implementation
const suggestions = [];

const acceptSuggestion = (suggestion) => {
  console.log("Accepting suggestion:", suggestion);
};

const dismissSuggestion = (suggestionId) => {
  console.log("Dismissing suggestion:", suggestionId);
};

export default function AIAgentPage() {
  const insets = useSafeAreaInsets();
  const { t, isRTL } = useLanguage();

  const {
    agentStatus,
    loading,
    recentActions,
    delegations,
    settings,
    toggleAgentStatus,
    toggleSetting,
    handleDelegationAction,
  } = useAIAgent();

  if (loading) {
    return <LoadingState t={t} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <StatusBar style="light" />

      <PageHeader t={t} isRTL={isRTL} insets={insets} />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Agent Status Card */}
        <View
          style={{ marginHorizontal: 20, marginTop: -20, marginBottom: 20 }}
        >
          <AgentStatusCard
            agentStatus={agentStatus}
            toggleAgentStatus={toggleAgentStatus}
            t={t}
            isRTL={isRTL}
          />
        </View>

        {/* Delegation Setup Button */}
        <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
          <DelegationSetupButtons isRTL={isRTL} />
        </View>

        {/* Active Delegations */}
        {delegations.length > 0 && (
          <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
            <ActiveDelegations
              delegations={delegations}
              onAction={handleDelegationAction}
              t={t}
              isRTL={isRTL}
            />
          </View>
        )}

        {/* Smart Suggestions */}
        {suggestions.length > 0 && (
          <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
            <SmartSuggestions
              suggestions={suggestions}
              onAccept={acceptSuggestion}
              onDismiss={dismissSuggestion}
              t={t}
              isRTL={isRTL}
            />
          </View>
        )}

        {/* AI Capabilities */}
        <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
          <AICapabilities
            settings={settings}
            onToggle={toggleSetting}
            t={t}
            isRTL={isRTL}
          />
        </View>

        {/* Recent AI Activity */}
        <View style={{ marginHorizontal: 20, marginBottom: 24 }}>
          <RecentActivity actions={recentActions} t={t} isRTL={isRTL} />
        </View>
      </ScrollView>
    </View>
  );
}
