import {
  appBskyActorGetPreferences,
  appBskyActorGetProfile,
  appBskyActorGetProfiles,
  appBskyActorGetSuggestions,
  appBskyActorPutPreferences,
  appBskyActorSearchActors,
  appBskyActorSearchActorsTypeahead,
  appBskyAgeassuranceBegin,
  appBskyAgeassuranceGetConfig,
  appBskyAgeassuranceGetState,
  appBskyBookmarkCreateBookmark,
  appBskyBookmarkDeleteBookmark,
  appBskyBookmarkGetBookmarks,
  appBskyContactDismissMatch,
  appBskyContactGetMatches,
  appBskyContactGetSyncStatus,
  appBskyContactImportContacts,
  appBskyContactRemoveData,
  appBskyContactSendNotification,
  appBskyContactStartPhoneVerification,
  appBskyContactVerifyPhone,
  appBskyDraftCreateDraft,
  appBskyDraftDeleteDraft,
  appBskyDraftGetDrafts,
  appBskyDraftUpdateDraft,
  appBskyEmbedGetEmbedExternalView,
  appBskyFeedDescribeFeedGenerator,
  appBskyFeedGetActorFeeds,
  appBskyFeedGetActorLikes,
  appBskyFeedGetAuthorFeed,
  appBskyFeedGetFeed,
  appBskyFeedGetFeedGenerator,
  appBskyFeedGetFeedGenerators,
  appBskyFeedGetFeedSkeleton,
  appBskyFeedGetLikes,
  appBskyFeedGetListFeed,
  appBskyFeedGetPostThread,
  appBskyFeedGetPostVersions,
  appBskyFeedGetPosts,
  appBskyFeedGetQuotes,
  appBskyFeedGetRepostedBy,
  appBskyFeedGetSuggestedFeeds,
  appBskyFeedGetTimeline,
  appBskyFeedSearchPosts,
  appBskyFeedSearchPostsV2,
  appBskyFeedSendInteractions,
  appBskyGraphGetActorStarterPacks,
  appBskyGraphGetBlocks,
  appBskyGraphGetFollowers,
  appBskyGraphGetFollows,
  appBskyGraphGetKnownFollowers,
  appBskyGraphGetList,
  appBskyGraphGetListBlocks,
  appBskyGraphGetListMutes,
  appBskyGraphGetLists,
  appBskyGraphGetListsWithMembership,
  appBskyGraphGetMutes,
  appBskyGraphGetRelationships,
  appBskyGraphGetStarterPack,
  appBskyGraphGetStarterPacks,
  appBskyGraphGetStarterPacksWithMembership,
  appBskyGraphGetSuggestedFollowsByActor,
  appBskyGraphMuteActor,
  appBskyGraphMuteActorList,
  appBskyGraphMuteThread,
  appBskyGraphSearchStarterPacks,
  appBskyGraphSearchStarterPacksV2,
  appBskyGraphUnmuteActor,
  appBskyGraphUnmuteActorList,
  appBskyGraphUnmuteThread,
  appBskyLabelerGetServices,
  appBskyNotificationGetGroupedNotifications,
  appBskyNotificationGetPreferences,
  appBskyNotificationGetUnreadCount,
  appBskyNotificationListActivitySubscriptions,
  appBskyNotificationListNotifications,
  appBskyNotificationPutActivitySubscription,
  appBskyNotificationPutPreferences,
  appBskyNotificationPutPreferencesV2,
  appBskyNotificationRegisterPush,
  appBskyNotificationUnregisterPush,
  appBskyNotificationUpdateSeen,
  appBskyUnspeccedGetAgeAssuranceState,
  appBskyUnspeccedGetAtmosphereApps,
  appBskyUnspeccedGetAtmosphereExploreArticleRecommendations,
  appBskyUnspeccedGetAtmosphereExploreTab,
  appBskyUnspeccedGetAtmosphereTimelineV2,
  appBskyUnspeccedGetConfig,
  appBskyUnspeccedGetOnboardingSuggestedStarterPacks,
  appBskyUnspeccedGetOnboardingSuggestedStarterPacksSkeleton,
  appBskyUnspeccedGetOnboardingSuggestedUsersSkeleton,
  appBskyUnspeccedGetPopularFeedGenerators,
  appBskyUnspeccedGetPostThreadOtherV2,
  appBskyUnspeccedGetPostThreadV2,
  appBskyUnspeccedGetSuggestedFeeds,
  appBskyUnspeccedGetSuggestedFeedsSkeleton,
  appBskyUnspeccedGetSuggestedOnboardingUsers,
  appBskyUnspeccedGetSuggestedStarterPacks,
  appBskyUnspeccedGetSuggestedStarterPacksSkeleton,
  appBskyUnspeccedGetSuggestedUsers,
  appBskyUnspeccedGetSuggestedUsersForDiscover,
  appBskyUnspeccedGetSuggestedUsersForDiscoverSkeleton,
  appBskyUnspeccedGetSuggestedUsersForExplore,
  appBskyUnspeccedGetSuggestedUsersForExploreSkeleton,
  appBskyUnspeccedGetSuggestedUsersForSeeMore,
  appBskyUnspeccedGetSuggestedUsersForSeeMoreSkeleton,
  appBskyUnspeccedGetSuggestedUsersSkeleton,
  appBskyUnspeccedGetSuggestionsSkeleton,
  appBskyUnspeccedGetTaggedSuggestions,
  appBskyUnspeccedGetTrendingTopics,
  appBskyUnspeccedGetTrends,
  appBskyUnspeccedGetTrendsSkeleton,
  appBskyUnspeccedInitAgeAssurance,
  appBskyUnspeccedSearchActorsSkeleton,
  appBskyUnspeccedSearchPostsSkeleton,
  appBskyUnspeccedSearchStarterPacksSkeleton,
  appBskyVideoAbortUpload,
  appBskyVideoFinishUpload,
  appBskyVideoGetJobStatus,
  appBskyVideoGetUploadLimits,
  appBskyVideoGetUploadStatus,
  appBskyVideoStartUpload,
  appBskyVideoUploadPart,
  appBskyVideoUploadVideo,
  chatBskyActorDeleteAccount,
  chatBskyActorExportAccountData,
  chatBskyActorGetStatus,
  chatBskyConvoAcceptConvo,
  chatBskyConvoAddReaction,
  chatBskyConvoDeleteMessageForSelf,
  chatBskyConvoGetConvo,
  chatBskyConvoGetConvoAvailability,
  chatBskyConvoGetConvoForMembers,
  chatBskyConvoGetConvoMembers,
  chatBskyConvoGetLog,
  chatBskyConvoGetMessages,
  chatBskyConvoGetUnreadCounts,
  chatBskyConvoLeaveConvo,
  chatBskyConvoListConvoRequests,
  chatBskyConvoListConvos,
  chatBskyConvoLockConvo,
  chatBskyConvoMuteConvo,
  chatBskyConvoRemoveReaction,
  chatBskyConvoSendMessage,
  chatBskyConvoSendMessageBatch,
  chatBskyConvoUnlockConvo,
  chatBskyConvoUnmuteConvo,
  chatBskyConvoUpdateAllRead,
  chatBskyConvoUpdateRead,
  chatBskyGroupAddMembers,
  chatBskyGroupApproveJoinRequest,
  chatBskyGroupCreateGroup,
  chatBskyGroupCreateJoinLink,
  chatBskyGroupDisableJoinLink,
  chatBskyGroupEditGroup,
  chatBskyGroupEditJoinLink,
  chatBskyGroupEnableJoinLink,
  chatBskyGroupGetJoinLinkPreviews,
  chatBskyGroupListJoinRequests,
  chatBskyGroupListMutualGroups,
  chatBskyGroupRejectJoinRequest,
  chatBskyGroupRemoveMembers,
  chatBskyGroupRequestJoin,
  chatBskyGroupUpdateJoinRequestsRead,
  chatBskyGroupWithdrawJoinRequest,
  chatBskyModerationGetActorMetadata,
  chatBskyModerationGetConvo,
  chatBskyModerationGetConvoMembers,
  chatBskyModerationGetConvos,
  chatBskyModerationGetMessageContext,
  chatBskyModerationUpdateActorAccess,
  chatBskyNotificationGetPreferences,
  chatBskyNotificationPutPreferences,
  comAtprotoAdminDeleteAccount,
  comAtprotoAdminDisableAccountInvites,
  comAtprotoAdminDisableInviteCodes,
  comAtprotoAdminEnableAccountInvites,
  comAtprotoAdminGetAccountInfo,
  comAtprotoAdminGetAccountInfos,
  comAtprotoAdminGetInviteCodes,
  comAtprotoAdminGetSubjectStatus,
  comAtprotoAdminSearchAccounts,
  comAtprotoAdminSendEmail,
  comAtprotoAdminUpdateAccountEmail,
  comAtprotoAdminUpdateAccountHandle,
  comAtprotoAdminUpdateAccountPassword,
  comAtprotoAdminUpdateAccountSigningKey,
  comAtprotoAdminUpdateSubjectStatus,
  comAtprotoIdentityGetRecommendedDidCredentials,
  comAtprotoIdentityRefreshIdentity,
  comAtprotoIdentityRequestPlcOperationSignature,
  comAtprotoIdentityResolveDid,
  comAtprotoIdentityResolveHandle,
  comAtprotoIdentityResolveIdentity,
  comAtprotoIdentitySignPlcOperation,
  comAtprotoIdentitySubmitPlcOperation,
  comAtprotoIdentityUpdateHandle,
  comAtprotoLabelQueryLabels,
  comAtprotoLexiconResolveLexicon,
  comAtprotoManagedspaceCheckAccess,
  comAtprotoMemberspaceListMembers,
  comAtprotoMemberspacePutMembers,
  comAtprotoMemberspaceRemoveMembers,
  comAtprotoModerationCreateReport,
  comAtprotoRepoApplyWrites,
  comAtprotoRepoCreateRecord,
  comAtprotoRepoDeleteRecord,
  comAtprotoRepoDescribeRepo,
  comAtprotoRepoGetRecord,
  comAtprotoRepoImportRepo,
  comAtprotoRepoListMissingBlobs,
  comAtprotoRepoListRecords,
  comAtprotoRepoPutRecord,
  comAtprotoRepoUploadBlob,
  comAtprotoServerActivateAccount,
  comAtprotoServerCheckAccountStatus,
  comAtprotoServerConfirmEmail,
  comAtprotoServerCreateAccount,
  comAtprotoServerCreateAppPassword,
  comAtprotoServerCreateInviteCode,
  comAtprotoServerCreateInviteCodes,
  comAtprotoServerCreateSession,
  comAtprotoServerDeactivateAccount,
  comAtprotoServerDeleteAccount,
  comAtprotoServerDeleteSession,
  comAtprotoServerDescribeServer,
  comAtprotoServerGetAccountInviteCodes,
  comAtprotoServerGetServiceAuth,
  comAtprotoServerGetSession,
  comAtprotoServerListAppPasswords,
  comAtprotoServerRefreshSession,
  comAtprotoServerRequestAccountDelete,
  comAtprotoServerRequestEmailConfirmation,
  comAtprotoServerRequestEmailUpdate,
  comAtprotoServerRequestPasswordReset,
  comAtprotoServerReserveKemKey,
  comAtprotoServerReserveSigningKey,
  comAtprotoServerResetPassword,
  comAtprotoServerRevokeAppPassword,
  comAtprotoServerUpdateEmail,
  comAtprotoSpaceApplyWrites,
  comAtprotoSpaceAuthorizeSpaceSync,
  comAtprotoSpaceClearRecords,
  comAtprotoSpaceConfirmRegistration,
  comAtprotoSpaceCreateRecord,
  comAtprotoSpaceCreateSpace,
  comAtprotoSpaceDeleteRecord,
  comAtprotoSpaceDeleteSpace,
  comAtprotoSpaceExportSpaceMeta,
  comAtprotoSpaceGetBlob,
  comAtprotoSpaceGetDelegationToken,
  comAtprotoSpaceGetLatestCommit,
  comAtprotoSpaceGetRecord,
  comAtprotoSpaceGetRepo,
  comAtprotoSpaceGetSpace,
  comAtprotoSpaceImportRepo,
  comAtprotoSpaceImportSpaceMeta,
  comAtprotoSpaceListBlobs,
  comAtprotoSpaceListRecords,
  comAtprotoSpaceListRepoOps,
  comAtprotoSpaceListSpaces,
  comAtprotoSpaceListWriters,
  comAtprotoSpaceNotifyCredentialsRevoked,
  comAtprotoSpaceNotifyRepoUpdate,
  comAtprotoSpaceNotifySpaceUpdate,
  comAtprotoSpacePutRecord,
  comAtprotoSpaceRemoveWriter,
  comAtprotoSpaceUpdateSpace,
  comAtprotoSyncGetBlob,
  comAtprotoSyncGetBlocks,
  comAtprotoSyncGetCheckout,
  comAtprotoSyncGetHead,
  comAtprotoSyncGetHostStatus,
  comAtprotoSyncGetLatestCommit,
  comAtprotoSyncGetRecord,
  comAtprotoSyncGetRepo,
  comAtprotoSyncGetRepoStatus,
  comAtprotoSyncListBlobs,
  comAtprotoSyncListHosts,
  comAtprotoSyncListRepos,
  comAtprotoSyncListReposByCollection,
  comAtprotoSyncNotifyOfUpdate,
  comAtprotoSyncRequestCrawl,
  comAtprotoTempAddReservedHandle,
  comAtprotoTempCheckHandleAvailability,
  comAtprotoTempCheckSignupQueue,
  comAtprotoTempDereferenceScope,
  comAtprotoTempFetchLabels,
  comAtprotoTempRequestPhoneVerification,
  comAtprotoTempRevokeAccountCredentials,
  toolsOzoneCommunicationCreateTemplate,
  toolsOzoneCommunicationDeleteTemplate,
  toolsOzoneCommunicationListTemplates,
  toolsOzoneCommunicationUpdateTemplate,
  toolsOzoneHostingGetAccountHistory,
  toolsOzoneInboxAppealActionedSubject,
  toolsOzoneInboxGetAccountStatus,
  toolsOzoneInboxGetActionedSubject,
  toolsOzoneInboxGetNotificationPreferences,
  toolsOzoneInboxGetReport,
  toolsOzoneInboxGetUnreadCount,
  toolsOzoneInboxListActionedSubjects,
  toolsOzoneInboxListNotifications,
  toolsOzoneInboxListReports,
  toolsOzoneInboxPutNotificationPreferences,
  toolsOzoneInboxUpdateSeen,
  toolsOzoneModerationCancelScheduledActions,
  toolsOzoneModerationEmitEvent,
  toolsOzoneModerationEmitEvents,
  toolsOzoneModerationGetAccountPreferences,
  toolsOzoneModerationGetAccountTimeline,
  toolsOzoneModerationGetEvent,
  toolsOzoneModerationGetRecord,
  toolsOzoneModerationGetRecords,
  toolsOzoneModerationGetRepo,
  toolsOzoneModerationGetReporterStats,
  toolsOzoneModerationGetRepos,
  toolsOzoneModerationGetSubjects,
  toolsOzoneModerationListScheduledActions,
  toolsOzoneModerationQueryEvents,
  toolsOzoneModerationQueryStatuses,
  toolsOzoneModerationScheduleAction,
  toolsOzoneModerationSearchRepos,
  toolsOzoneQueueAssignModerator,
  toolsOzoneQueueCreateQueue,
  toolsOzoneQueueDeleteQueue,
  toolsOzoneQueueGetAssignments,
  toolsOzoneQueueListQueues,
  toolsOzoneQueueRouteReports,
  toolsOzoneQueueUnassignModerator,
  toolsOzoneQueueUpdateQueue,
  toolsOzoneReportAssignModerator,
  toolsOzoneReportCloseReport,
  toolsOzoneReportCloseReports,
  toolsOzoneReportCreateActivity,
  toolsOzoneReportGetAssignments,
  toolsOzoneReportGetHistoricalStats,
  toolsOzoneReportGetLatestReport,
  toolsOzoneReportGetLiveStats,
  toolsOzoneReportGetReport,
  toolsOzoneReportGetStatGroupDetails,
  toolsOzoneReportListActivities,
  toolsOzoneReportQueryActivities,
  toolsOzoneReportQueryModeratorActivity,
  toolsOzoneReportQueryReports,
  toolsOzoneReportReassignQueue,
  toolsOzoneReportRefreshStats,
  toolsOzoneReportUnassignModerator,
  toolsOzoneSafelinkAddRule,
  toolsOzoneSafelinkQueryEvents,
  toolsOzoneSafelinkQueryRules,
  toolsOzoneSafelinkRemoveRule,
  toolsOzoneSafelinkSyncSource,
  toolsOzoneSafelinkUpdateRule,
  toolsOzoneServerGetCapabilities,
  toolsOzoneServerGetConfig,
  toolsOzoneSetAddValues,
  toolsOzoneSetDeleteSet,
  toolsOzoneSetDeleteValues,
  toolsOzoneSetGetValues,
  toolsOzoneSetQuerySets,
  toolsOzoneSetUpsertSet,
  toolsOzoneSettingListOptions,
  toolsOzoneSettingRemoveOptions,
  toolsOzoneSettingUpsertOption,
  toolsOzoneSignatureFindCorrelation,
  toolsOzoneSignatureFindRelatedAccounts,
  toolsOzoneSignatureSearchAccounts,
  toolsOzoneTeamAddMember,
  toolsOzoneTeamDeleteMember,
  toolsOzoneTeamListMembers,
  toolsOzoneTeamListOnlineMembers,
  toolsOzoneTeamUpdateMember,
  toolsOzoneVerificationGrantVerifications,
  toolsOzoneVerificationListVerifications,
  toolsOzoneVerificationRevokeVerifications,
} from "./xshots.js";

import type {
  OperationMap,
} from "./operation-handler.js";

export const handlers = {
  "app.bsky.actor.getPreferences":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyActorGetPreferences(
        requestOptions as Parameters<typeof appBskyActorGetPreferences>[0],
      ),
  "app.bsky.actor.getProfile":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyActorGetProfile(
        params as Parameters<typeof appBskyActorGetProfile>[0],
        requestOptions as Parameters<typeof appBskyActorGetProfile>[1],
      ),
  "app.bsky.actor.getProfiles":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyActorGetProfiles(
        params as Parameters<typeof appBskyActorGetProfiles>[0],
        requestOptions as Parameters<typeof appBskyActorGetProfiles>[1],
      ),
  "app.bsky.actor.getSuggestions":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyActorGetSuggestions(
        params as Parameters<typeof appBskyActorGetSuggestions>[0],
        requestOptions as Parameters<typeof appBskyActorGetSuggestions>[1],
      ),
  "app.bsky.actor.putPreferences":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyActorPutPreferences(
        input as Parameters<typeof appBskyActorPutPreferences>[0],
        requestOptions as Parameters<typeof appBskyActorPutPreferences>[1],
      ),
  "app.bsky.actor.searchActors":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyActorSearchActors(
        params as Parameters<typeof appBskyActorSearchActors>[0],
        requestOptions as Parameters<typeof appBskyActorSearchActors>[1],
      ),
  "app.bsky.actor.searchActorsTypeahead":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyActorSearchActorsTypeahead(
        params as Parameters<typeof appBskyActorSearchActorsTypeahead>[0],
        requestOptions as Parameters<typeof appBskyActorSearchActorsTypeahead>[1],
      ),
  "app.bsky.ageassurance.begin":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyAgeassuranceBegin(
        input as Parameters<typeof appBskyAgeassuranceBegin>[0],
        requestOptions as Parameters<typeof appBskyAgeassuranceBegin>[1],
      ),
  "app.bsky.ageassurance.getConfig":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyAgeassuranceGetConfig(
        requestOptions as Parameters<typeof appBskyAgeassuranceGetConfig>[0],
      ),
  "app.bsky.ageassurance.getState":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyAgeassuranceGetState(
        params as Parameters<typeof appBskyAgeassuranceGetState>[0],
        requestOptions as Parameters<typeof appBskyAgeassuranceGetState>[1],
      ),
  "app.bsky.bookmark.createBookmark":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyBookmarkCreateBookmark(
        input as Parameters<typeof appBskyBookmarkCreateBookmark>[0],
        requestOptions as Parameters<typeof appBskyBookmarkCreateBookmark>[1],
      ),
  "app.bsky.bookmark.deleteBookmark":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyBookmarkDeleteBookmark(
        input as Parameters<typeof appBskyBookmarkDeleteBookmark>[0],
        requestOptions as Parameters<typeof appBskyBookmarkDeleteBookmark>[1],
      ),
  "app.bsky.bookmark.getBookmarks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyBookmarkGetBookmarks(
        params as Parameters<typeof appBskyBookmarkGetBookmarks>[0],
        requestOptions as Parameters<typeof appBskyBookmarkGetBookmarks>[1],
      ),
  "app.bsky.contact.dismissMatch":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyContactDismissMatch(
        input as Parameters<typeof appBskyContactDismissMatch>[0],
        requestOptions as Parameters<typeof appBskyContactDismissMatch>[1],
      ),
  "app.bsky.contact.getMatches":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyContactGetMatches(
        params as Parameters<typeof appBskyContactGetMatches>[0],
        requestOptions as Parameters<typeof appBskyContactGetMatches>[1],
      ),
  "app.bsky.contact.getSyncStatus":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyContactGetSyncStatus(
        requestOptions as Parameters<typeof appBskyContactGetSyncStatus>[0],
      ),
  "app.bsky.contact.importContacts":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyContactImportContacts(
        input as Parameters<typeof appBskyContactImportContacts>[0],
        requestOptions as Parameters<typeof appBskyContactImportContacts>[1],
      ),
  "app.bsky.contact.removeData":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyContactRemoveData(
        input as Parameters<typeof appBskyContactRemoveData>[0],
        requestOptions as Parameters<typeof appBskyContactRemoveData>[1],
      ),
  "app.bsky.contact.sendNotification":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyContactSendNotification(
        input as Parameters<typeof appBskyContactSendNotification>[0],
        requestOptions as Parameters<typeof appBskyContactSendNotification>[1],
      ),
  "app.bsky.contact.startPhoneVerification":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyContactStartPhoneVerification(
        input as Parameters<typeof appBskyContactStartPhoneVerification>[0],
        requestOptions as Parameters<typeof appBskyContactStartPhoneVerification>[1],
      ),
  "app.bsky.contact.verifyPhone":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyContactVerifyPhone(
        input as Parameters<typeof appBskyContactVerifyPhone>[0],
        requestOptions as Parameters<typeof appBskyContactVerifyPhone>[1],
      ),
  "app.bsky.draft.createDraft":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyDraftCreateDraft(
        input as Parameters<typeof appBskyDraftCreateDraft>[0],
        requestOptions as Parameters<typeof appBskyDraftCreateDraft>[1],
      ),
  "app.bsky.draft.deleteDraft":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyDraftDeleteDraft(
        input as Parameters<typeof appBskyDraftDeleteDraft>[0],
        requestOptions as Parameters<typeof appBskyDraftDeleteDraft>[1],
      ),
  "app.bsky.draft.getDrafts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyDraftGetDrafts(
        params as Parameters<typeof appBskyDraftGetDrafts>[0],
        requestOptions as Parameters<typeof appBskyDraftGetDrafts>[1],
      ),
  "app.bsky.draft.updateDraft":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyDraftUpdateDraft(
        input as Parameters<typeof appBskyDraftUpdateDraft>[0],
        requestOptions as Parameters<typeof appBskyDraftUpdateDraft>[1],
      ),
  "app.bsky.embed.getEmbedExternalView":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyEmbedGetEmbedExternalView(
        params as Parameters<typeof appBskyEmbedGetEmbedExternalView>[0],
        requestOptions as Parameters<typeof appBskyEmbedGetEmbedExternalView>[1],
      ),
  "app.bsky.feed.describeFeedGenerator":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedDescribeFeedGenerator(
        requestOptions as Parameters<typeof appBskyFeedDescribeFeedGenerator>[0],
      ),
  "app.bsky.feed.getActorFeeds":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetActorFeeds(
        params as Parameters<typeof appBskyFeedGetActorFeeds>[0],
        requestOptions as Parameters<typeof appBskyFeedGetActorFeeds>[1],
      ),
  "app.bsky.feed.getActorLikes":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetActorLikes(
        params as Parameters<typeof appBskyFeedGetActorLikes>[0],
        requestOptions as Parameters<typeof appBskyFeedGetActorLikes>[1],
      ),
  "app.bsky.feed.getAuthorFeed":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetAuthorFeed(
        params as Parameters<typeof appBskyFeedGetAuthorFeed>[0],
        requestOptions as Parameters<typeof appBskyFeedGetAuthorFeed>[1],
      ),
  "app.bsky.feed.getFeed":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetFeed(
        params as Parameters<typeof appBskyFeedGetFeed>[0],
        requestOptions as Parameters<typeof appBskyFeedGetFeed>[1],
      ),
  "app.bsky.feed.getFeedGenerator":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetFeedGenerator(
        params as Parameters<typeof appBskyFeedGetFeedGenerator>[0],
        requestOptions as Parameters<typeof appBskyFeedGetFeedGenerator>[1],
      ),
  "app.bsky.feed.getFeedGenerators":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetFeedGenerators(
        params as Parameters<typeof appBskyFeedGetFeedGenerators>[0],
        requestOptions as Parameters<typeof appBskyFeedGetFeedGenerators>[1],
      ),
  "app.bsky.feed.getFeedSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetFeedSkeleton(
        params as Parameters<typeof appBskyFeedGetFeedSkeleton>[0],
        requestOptions as Parameters<typeof appBskyFeedGetFeedSkeleton>[1],
      ),
  "app.bsky.feed.getLikes":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetLikes(
        params as Parameters<typeof appBskyFeedGetLikes>[0],
        requestOptions as Parameters<typeof appBskyFeedGetLikes>[1],
      ),
  "app.bsky.feed.getListFeed":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetListFeed(
        params as Parameters<typeof appBskyFeedGetListFeed>[0],
        requestOptions as Parameters<typeof appBskyFeedGetListFeed>[1],
      ),
  "app.bsky.feed.getPostThread":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetPostThread(
        params as Parameters<typeof appBskyFeedGetPostThread>[0],
        requestOptions as Parameters<typeof appBskyFeedGetPostThread>[1],
      ),
  "app.bsky.feed.getPostVersions":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetPostVersions(
        params as Parameters<typeof appBskyFeedGetPostVersions>[0],
        requestOptions as Parameters<typeof appBskyFeedGetPostVersions>[1],
      ),
  "app.bsky.feed.getPosts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetPosts(
        params as Parameters<typeof appBskyFeedGetPosts>[0],
        requestOptions as Parameters<typeof appBskyFeedGetPosts>[1],
      ),
  "app.bsky.feed.getQuotes":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetQuotes(
        params as Parameters<typeof appBskyFeedGetQuotes>[0],
        requestOptions as Parameters<typeof appBskyFeedGetQuotes>[1],
      ),
  "app.bsky.feed.getRepostedBy":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetRepostedBy(
        params as Parameters<typeof appBskyFeedGetRepostedBy>[0],
        requestOptions as Parameters<typeof appBskyFeedGetRepostedBy>[1],
      ),
  "app.bsky.feed.getSuggestedFeeds":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetSuggestedFeeds(
        params as Parameters<typeof appBskyFeedGetSuggestedFeeds>[0],
        requestOptions as Parameters<typeof appBskyFeedGetSuggestedFeeds>[1],
      ),
  "app.bsky.feed.getTimeline":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedGetTimeline(
        params as Parameters<typeof appBskyFeedGetTimeline>[0],
        requestOptions as Parameters<typeof appBskyFeedGetTimeline>[1],
      ),
  "app.bsky.feed.searchPosts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedSearchPosts(
        params as Parameters<typeof appBskyFeedSearchPosts>[0],
        requestOptions as Parameters<typeof appBskyFeedSearchPosts>[1],
      ),
  "app.bsky.feed.searchPostsV2":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyFeedSearchPostsV2(
        params as Parameters<typeof appBskyFeedSearchPostsV2>[0],
        requestOptions as Parameters<typeof appBskyFeedSearchPostsV2>[1],
      ),
  "app.bsky.feed.sendInteractions":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyFeedSendInteractions(
        input as Parameters<typeof appBskyFeedSendInteractions>[0],
        requestOptions as Parameters<typeof appBskyFeedSendInteractions>[1],
      ),
  "app.bsky.graph.getActorStarterPacks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetActorStarterPacks(
        params as Parameters<typeof appBskyGraphGetActorStarterPacks>[0],
        requestOptions as Parameters<typeof appBskyGraphGetActorStarterPacks>[1],
      ),
  "app.bsky.graph.getBlocks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetBlocks(
        params as Parameters<typeof appBskyGraphGetBlocks>[0],
        requestOptions as Parameters<typeof appBskyGraphGetBlocks>[1],
      ),
  "app.bsky.graph.getFollowers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetFollowers(
        params as Parameters<typeof appBskyGraphGetFollowers>[0],
        requestOptions as Parameters<typeof appBskyGraphGetFollowers>[1],
      ),
  "app.bsky.graph.getFollows":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetFollows(
        params as Parameters<typeof appBskyGraphGetFollows>[0],
        requestOptions as Parameters<typeof appBskyGraphGetFollows>[1],
      ),
  "app.bsky.graph.getKnownFollowers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetKnownFollowers(
        params as Parameters<typeof appBskyGraphGetKnownFollowers>[0],
        requestOptions as Parameters<typeof appBskyGraphGetKnownFollowers>[1],
      ),
  "app.bsky.graph.getList":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetList(
        params as Parameters<typeof appBskyGraphGetList>[0],
        requestOptions as Parameters<typeof appBskyGraphGetList>[1],
      ),
  "app.bsky.graph.getListBlocks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetListBlocks(
        params as Parameters<typeof appBskyGraphGetListBlocks>[0],
        requestOptions as Parameters<typeof appBskyGraphGetListBlocks>[1],
      ),
  "app.bsky.graph.getListMutes":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetListMutes(
        params as Parameters<typeof appBskyGraphGetListMutes>[0],
        requestOptions as Parameters<typeof appBskyGraphGetListMutes>[1],
      ),
  "app.bsky.graph.getLists":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetLists(
        params as Parameters<typeof appBskyGraphGetLists>[0],
        requestOptions as Parameters<typeof appBskyGraphGetLists>[1],
      ),
  "app.bsky.graph.getListsWithMembership":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetListsWithMembership(
        params as Parameters<typeof appBskyGraphGetListsWithMembership>[0],
        requestOptions as Parameters<typeof appBskyGraphGetListsWithMembership>[1],
      ),
  "app.bsky.graph.getMutes":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetMutes(
        params as Parameters<typeof appBskyGraphGetMutes>[0],
        requestOptions as Parameters<typeof appBskyGraphGetMutes>[1],
      ),
  "app.bsky.graph.getRelationships":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetRelationships(
        params as Parameters<typeof appBskyGraphGetRelationships>[0],
        requestOptions as Parameters<typeof appBskyGraphGetRelationships>[1],
      ),
  "app.bsky.graph.getStarterPack":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetStarterPack(
        params as Parameters<typeof appBskyGraphGetStarterPack>[0],
        requestOptions as Parameters<typeof appBskyGraphGetStarterPack>[1],
      ),
  "app.bsky.graph.getStarterPacks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetStarterPacks(
        params as Parameters<typeof appBskyGraphGetStarterPacks>[0],
        requestOptions as Parameters<typeof appBskyGraphGetStarterPacks>[1],
      ),
  "app.bsky.graph.getStarterPacksWithMembership":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetStarterPacksWithMembership(
        params as Parameters<typeof appBskyGraphGetStarterPacksWithMembership>[0],
        requestOptions as Parameters<typeof appBskyGraphGetStarterPacksWithMembership>[1],
      ),
  "app.bsky.graph.getSuggestedFollowsByActor":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphGetSuggestedFollowsByActor(
        params as Parameters<typeof appBskyGraphGetSuggestedFollowsByActor>[0],
        requestOptions as Parameters<typeof appBskyGraphGetSuggestedFollowsByActor>[1],
      ),
  "app.bsky.graph.muteActor":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyGraphMuteActor(
        input as Parameters<typeof appBskyGraphMuteActor>[0],
        requestOptions as Parameters<typeof appBskyGraphMuteActor>[1],
      ),
  "app.bsky.graph.muteActorList":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyGraphMuteActorList(
        input as Parameters<typeof appBskyGraphMuteActorList>[0],
        requestOptions as Parameters<typeof appBskyGraphMuteActorList>[1],
      ),
  "app.bsky.graph.muteThread":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyGraphMuteThread(
        input as Parameters<typeof appBskyGraphMuteThread>[0],
        requestOptions as Parameters<typeof appBskyGraphMuteThread>[1],
      ),
  "app.bsky.graph.searchStarterPacks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphSearchStarterPacks(
        params as Parameters<typeof appBskyGraphSearchStarterPacks>[0],
        requestOptions as Parameters<typeof appBskyGraphSearchStarterPacks>[1],
      ),
  "app.bsky.graph.searchStarterPacksV2":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyGraphSearchStarterPacksV2(
        params as Parameters<typeof appBskyGraphSearchStarterPacksV2>[0],
        requestOptions as Parameters<typeof appBskyGraphSearchStarterPacksV2>[1],
      ),
  "app.bsky.graph.unmuteActor":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyGraphUnmuteActor(
        input as Parameters<typeof appBskyGraphUnmuteActor>[0],
        requestOptions as Parameters<typeof appBskyGraphUnmuteActor>[1],
      ),
  "app.bsky.graph.unmuteActorList":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyGraphUnmuteActorList(
        input as Parameters<typeof appBskyGraphUnmuteActorList>[0],
        requestOptions as Parameters<typeof appBskyGraphUnmuteActorList>[1],
      ),
  "app.bsky.graph.unmuteThread":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyGraphUnmuteThread(
        input as Parameters<typeof appBskyGraphUnmuteThread>[0],
        requestOptions as Parameters<typeof appBskyGraphUnmuteThread>[1],
      ),
  "app.bsky.labeler.getServices":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyLabelerGetServices(
        params as Parameters<typeof appBskyLabelerGetServices>[0],
        requestOptions as Parameters<typeof appBskyLabelerGetServices>[1],
      ),
  "app.bsky.notification.getGroupedNotifications":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyNotificationGetGroupedNotifications(
        params as Parameters<typeof appBskyNotificationGetGroupedNotifications>[0],
        requestOptions as Parameters<typeof appBskyNotificationGetGroupedNotifications>[1],
      ),
  "app.bsky.notification.getPreferences":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyNotificationGetPreferences(
        requestOptions as Parameters<typeof appBskyNotificationGetPreferences>[0],
      ),
  "app.bsky.notification.getUnreadCount":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyNotificationGetUnreadCount(
        params as Parameters<typeof appBskyNotificationGetUnreadCount>[0],
        requestOptions as Parameters<typeof appBskyNotificationGetUnreadCount>[1],
      ),
  "app.bsky.notification.listActivitySubscriptions":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyNotificationListActivitySubscriptions(
        params as Parameters<typeof appBskyNotificationListActivitySubscriptions>[0],
        requestOptions as Parameters<typeof appBskyNotificationListActivitySubscriptions>[1],
      ),
  "app.bsky.notification.listNotifications":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyNotificationListNotifications(
        params as Parameters<typeof appBskyNotificationListNotifications>[0],
        requestOptions as Parameters<typeof appBskyNotificationListNotifications>[1],
      ),
  "app.bsky.notification.putActivitySubscription":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyNotificationPutActivitySubscription(
        input as Parameters<typeof appBskyNotificationPutActivitySubscription>[0],
        requestOptions as Parameters<typeof appBskyNotificationPutActivitySubscription>[1],
      ),
  "app.bsky.notification.putPreferences":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyNotificationPutPreferences(
        input as Parameters<typeof appBskyNotificationPutPreferences>[0],
        requestOptions as Parameters<typeof appBskyNotificationPutPreferences>[1],
      ),
  "app.bsky.notification.putPreferencesV2":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyNotificationPutPreferencesV2(
        input as Parameters<typeof appBskyNotificationPutPreferencesV2>[0],
        requestOptions as Parameters<typeof appBskyNotificationPutPreferencesV2>[1],
      ),
  "app.bsky.notification.registerPush":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyNotificationRegisterPush(
        input as Parameters<typeof appBskyNotificationRegisterPush>[0],
        requestOptions as Parameters<typeof appBskyNotificationRegisterPush>[1],
      ),
  "app.bsky.notification.unregisterPush":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyNotificationUnregisterPush(
        input as Parameters<typeof appBskyNotificationUnregisterPush>[0],
        requestOptions as Parameters<typeof appBskyNotificationUnregisterPush>[1],
      ),
  "app.bsky.notification.updateSeen":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyNotificationUpdateSeen(
        input as Parameters<typeof appBskyNotificationUpdateSeen>[0],
        requestOptions as Parameters<typeof appBskyNotificationUpdateSeen>[1],
      ),
  "app.bsky.unspecced.getAgeAssuranceState":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetAgeAssuranceState(
        requestOptions as Parameters<typeof appBskyUnspeccedGetAgeAssuranceState>[0],
      ),
  "app.bsky.unspecced.getAtmosphereApps":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetAtmosphereApps(
        params as Parameters<typeof appBskyUnspeccedGetAtmosphereApps>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetAtmosphereApps>[1],
      ),
  "app.bsky.unspecced.getAtmosphereExploreArticleRecommendations":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetAtmosphereExploreArticleRecommendations(
        params as Parameters<typeof appBskyUnspeccedGetAtmosphereExploreArticleRecommendations>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetAtmosphereExploreArticleRecommendations>[1],
      ),
  "app.bsky.unspecced.getAtmosphereExploreTab":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetAtmosphereExploreTab(
        params as Parameters<typeof appBskyUnspeccedGetAtmosphereExploreTab>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetAtmosphereExploreTab>[1],
      ),
  "app.bsky.unspecced.getAtmosphereTimelineV2":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetAtmosphereTimelineV2(
        params as Parameters<typeof appBskyUnspeccedGetAtmosphereTimelineV2>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetAtmosphereTimelineV2>[1],
      ),
  "app.bsky.unspecced.getConfig":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetConfig(
        requestOptions as Parameters<typeof appBskyUnspeccedGetConfig>[0],
      ),
  "app.bsky.unspecced.getOnboardingSuggestedStarterPacks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetOnboardingSuggestedStarterPacks(
        params as Parameters<typeof appBskyUnspeccedGetOnboardingSuggestedStarterPacks>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetOnboardingSuggestedStarterPacks>[1],
      ),
  "app.bsky.unspecced.getOnboardingSuggestedStarterPacksSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetOnboardingSuggestedStarterPacksSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetOnboardingSuggestedStarterPacksSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetOnboardingSuggestedStarterPacksSkeleton>[1],
      ),
  "app.bsky.unspecced.getOnboardingSuggestedUsersSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetOnboardingSuggestedUsersSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetOnboardingSuggestedUsersSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetOnboardingSuggestedUsersSkeleton>[1],
      ),
  "app.bsky.unspecced.getPopularFeedGenerators":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetPopularFeedGenerators(
        params as Parameters<typeof appBskyUnspeccedGetPopularFeedGenerators>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetPopularFeedGenerators>[1],
      ),
  "app.bsky.unspecced.getPostThreadOtherV2":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetPostThreadOtherV2(
        params as Parameters<typeof appBskyUnspeccedGetPostThreadOtherV2>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetPostThreadOtherV2>[1],
      ),
  "app.bsky.unspecced.getPostThreadV2":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetPostThreadV2(
        params as Parameters<typeof appBskyUnspeccedGetPostThreadV2>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetPostThreadV2>[1],
      ),
  "app.bsky.unspecced.getSuggestedFeeds":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedFeeds(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedFeeds>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedFeeds>[1],
      ),
  "app.bsky.unspecced.getSuggestedFeedsSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedFeedsSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedFeedsSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedFeedsSkeleton>[1],
      ),
  "app.bsky.unspecced.getSuggestedOnboardingUsers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedOnboardingUsers(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedOnboardingUsers>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedOnboardingUsers>[1],
      ),
  "app.bsky.unspecced.getSuggestedStarterPacks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedStarterPacks(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedStarterPacks>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedStarterPacks>[1],
      ),
  "app.bsky.unspecced.getSuggestedStarterPacksSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedStarterPacksSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedStarterPacksSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedStarterPacksSkeleton>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsers(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsers>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsers>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsersForDiscover":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsersForDiscover(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForDiscover>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForDiscover>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsersForDiscoverSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsersForDiscoverSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForDiscoverSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForDiscoverSkeleton>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsersForExplore":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsersForExplore(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForExplore>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForExplore>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsersForExploreSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsersForExploreSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForExploreSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForExploreSkeleton>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsersForSeeMore":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsersForSeeMore(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForSeeMore>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForSeeMore>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsersForSeeMoreSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsersForSeeMoreSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForSeeMoreSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsersForSeeMoreSkeleton>[1],
      ),
  "app.bsky.unspecced.getSuggestedUsersSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestedUsersSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetSuggestedUsersSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestedUsersSkeleton>[1],
      ),
  "app.bsky.unspecced.getSuggestionsSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetSuggestionsSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetSuggestionsSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetSuggestionsSkeleton>[1],
      ),
  "app.bsky.unspecced.getTaggedSuggestions":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetTaggedSuggestions(
        requestOptions as Parameters<typeof appBskyUnspeccedGetTaggedSuggestions>[0],
      ),
  "app.bsky.unspecced.getTrendingTopics":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetTrendingTopics(
        params as Parameters<typeof appBskyUnspeccedGetTrendingTopics>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetTrendingTopics>[1],
      ),
  "app.bsky.unspecced.getTrends":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetTrends(
        params as Parameters<typeof appBskyUnspeccedGetTrends>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetTrends>[1],
      ),
  "app.bsky.unspecced.getTrendsSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedGetTrendsSkeleton(
        params as Parameters<typeof appBskyUnspeccedGetTrendsSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedGetTrendsSkeleton>[1],
      ),
  "app.bsky.unspecced.initAgeAssurance":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyUnspeccedInitAgeAssurance(
        input as Parameters<typeof appBskyUnspeccedInitAgeAssurance>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedInitAgeAssurance>[1],
      ),
  "app.bsky.unspecced.searchActorsSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedSearchActorsSkeleton(
        params as Parameters<typeof appBskyUnspeccedSearchActorsSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedSearchActorsSkeleton>[1],
      ),
  "app.bsky.unspecced.searchPostsSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedSearchPostsSkeleton(
        params as Parameters<typeof appBskyUnspeccedSearchPostsSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedSearchPostsSkeleton>[1],
      ),
  "app.bsky.unspecced.searchStarterPacksSkeleton":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyUnspeccedSearchStarterPacksSkeleton(
        params as Parameters<typeof appBskyUnspeccedSearchStarterPacksSkeleton>[0],
        requestOptions as Parameters<typeof appBskyUnspeccedSearchStarterPacksSkeleton>[1],
      ),
  "app.bsky.video.abortUpload":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyVideoAbortUpload(
        input as Parameters<typeof appBskyVideoAbortUpload>[0],
        requestOptions as Parameters<typeof appBskyVideoAbortUpload>[1],
      ),
  "app.bsky.video.finishUpload":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyVideoFinishUpload(
        input as Parameters<typeof appBskyVideoFinishUpload>[0],
        requestOptions as Parameters<typeof appBskyVideoFinishUpload>[1],
      ),
  "app.bsky.video.getJobStatus":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyVideoGetJobStatus(
        params as Parameters<typeof appBskyVideoGetJobStatus>[0],
        requestOptions as Parameters<typeof appBskyVideoGetJobStatus>[1],
      ),
  "app.bsky.video.getUploadLimits":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      appBskyVideoGetUploadLimits(
        requestOptions as Parameters<typeof appBskyVideoGetUploadLimits>[0],
      ),
  "app.bsky.video.getUploadStatus":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      appBskyVideoGetUploadStatus(
        params as Parameters<typeof appBskyVideoGetUploadStatus>[0],
        requestOptions as Parameters<typeof appBskyVideoGetUploadStatus>[1],
      ),
  "app.bsky.video.startUpload":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyVideoStartUpload(
        input as Parameters<typeof appBskyVideoStartUpload>[0],
        requestOptions as Parameters<typeof appBskyVideoStartUpload>[1],
      ),
  "app.bsky.video.uploadPart":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyVideoUploadPart(
        input as Parameters<typeof appBskyVideoUploadPart>[0],
        requestOptions as Parameters<typeof appBskyVideoUploadPart>[1],
      ),
  "app.bsky.video.uploadVideo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      appBskyVideoUploadVideo(
        input as Parameters<typeof appBskyVideoUploadVideo>[0],
        requestOptions as Parameters<typeof appBskyVideoUploadVideo>[1],
      ),
  "chat.bsky.actor.deleteAccount":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      chatBskyActorDeleteAccount(
        requestOptions as Parameters<typeof chatBskyActorDeleteAccount>[0],
      ),
  "chat.bsky.actor.exportAccountData":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      chatBskyActorExportAccountData(
        requestOptions as Parameters<typeof chatBskyActorExportAccountData>[0],
      ),
  "chat.bsky.actor.getStatus":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      chatBskyActorGetStatus(
        requestOptions as Parameters<typeof chatBskyActorGetStatus>[0],
      ),
  "chat.bsky.convo.acceptConvo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoAcceptConvo(
        input as Parameters<typeof chatBskyConvoAcceptConvo>[0],
        requestOptions as Parameters<typeof chatBskyConvoAcceptConvo>[1],
      ),
  "chat.bsky.convo.addReaction":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoAddReaction(
        input as Parameters<typeof chatBskyConvoAddReaction>[0],
        requestOptions as Parameters<typeof chatBskyConvoAddReaction>[1],
      ),
  "chat.bsky.convo.deleteMessageForSelf":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoDeleteMessageForSelf(
        input as Parameters<typeof chatBskyConvoDeleteMessageForSelf>[0],
        requestOptions as Parameters<typeof chatBskyConvoDeleteMessageForSelf>[1],
      ),
  "chat.bsky.convo.getConvo":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoGetConvo(
        params as Parameters<typeof chatBskyConvoGetConvo>[0],
        requestOptions as Parameters<typeof chatBskyConvoGetConvo>[1],
      ),
  "chat.bsky.convo.getConvoAvailability":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoGetConvoAvailability(
        params as Parameters<typeof chatBskyConvoGetConvoAvailability>[0],
        requestOptions as Parameters<typeof chatBskyConvoGetConvoAvailability>[1],
      ),
  "chat.bsky.convo.getConvoForMembers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoGetConvoForMembers(
        params as Parameters<typeof chatBskyConvoGetConvoForMembers>[0],
        requestOptions as Parameters<typeof chatBskyConvoGetConvoForMembers>[1],
      ),
  "chat.bsky.convo.getConvoMembers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoGetConvoMembers(
        params as Parameters<typeof chatBskyConvoGetConvoMembers>[0],
        requestOptions as Parameters<typeof chatBskyConvoGetConvoMembers>[1],
      ),
  "chat.bsky.convo.getLog":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoGetLog(
        params as Parameters<typeof chatBskyConvoGetLog>[0],
        requestOptions as Parameters<typeof chatBskyConvoGetLog>[1],
      ),
  "chat.bsky.convo.getMessages":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoGetMessages(
        params as Parameters<typeof chatBskyConvoGetMessages>[0],
        requestOptions as Parameters<typeof chatBskyConvoGetMessages>[1],
      ),
  "chat.bsky.convo.getUnreadCounts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoGetUnreadCounts(
        params as Parameters<typeof chatBskyConvoGetUnreadCounts>[0],
        requestOptions as Parameters<typeof chatBskyConvoGetUnreadCounts>[1],
      ),
  "chat.bsky.convo.leaveConvo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoLeaveConvo(
        input as Parameters<typeof chatBskyConvoLeaveConvo>[0],
        requestOptions as Parameters<typeof chatBskyConvoLeaveConvo>[1],
      ),
  "chat.bsky.convo.listConvoRequests":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoListConvoRequests(
        params as Parameters<typeof chatBskyConvoListConvoRequests>[0],
        requestOptions as Parameters<typeof chatBskyConvoListConvoRequests>[1],
      ),
  "chat.bsky.convo.listConvos":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyConvoListConvos(
        params as Parameters<typeof chatBskyConvoListConvos>[0],
        requestOptions as Parameters<typeof chatBskyConvoListConvos>[1],
      ),
  "chat.bsky.convo.lockConvo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoLockConvo(
        input as Parameters<typeof chatBskyConvoLockConvo>[0],
        requestOptions as Parameters<typeof chatBskyConvoLockConvo>[1],
      ),
  "chat.bsky.convo.muteConvo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoMuteConvo(
        input as Parameters<typeof chatBskyConvoMuteConvo>[0],
        requestOptions as Parameters<typeof chatBskyConvoMuteConvo>[1],
      ),
  "chat.bsky.convo.removeReaction":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoRemoveReaction(
        input as Parameters<typeof chatBskyConvoRemoveReaction>[0],
        requestOptions as Parameters<typeof chatBskyConvoRemoveReaction>[1],
      ),
  "chat.bsky.convo.sendMessage":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoSendMessage(
        input as Parameters<typeof chatBskyConvoSendMessage>[0],
        requestOptions as Parameters<typeof chatBskyConvoSendMessage>[1],
      ),
  "chat.bsky.convo.sendMessageBatch":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoSendMessageBatch(
        input as Parameters<typeof chatBskyConvoSendMessageBatch>[0],
        requestOptions as Parameters<typeof chatBskyConvoSendMessageBatch>[1],
      ),
  "chat.bsky.convo.unlockConvo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoUnlockConvo(
        input as Parameters<typeof chatBskyConvoUnlockConvo>[0],
        requestOptions as Parameters<typeof chatBskyConvoUnlockConvo>[1],
      ),
  "chat.bsky.convo.unmuteConvo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoUnmuteConvo(
        input as Parameters<typeof chatBskyConvoUnmuteConvo>[0],
        requestOptions as Parameters<typeof chatBskyConvoUnmuteConvo>[1],
      ),
  "chat.bsky.convo.updateAllRead":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoUpdateAllRead(
        input as Parameters<typeof chatBskyConvoUpdateAllRead>[0],
        requestOptions as Parameters<typeof chatBskyConvoUpdateAllRead>[1],
      ),
  "chat.bsky.convo.updateRead":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyConvoUpdateRead(
        input as Parameters<typeof chatBskyConvoUpdateRead>[0],
        requestOptions as Parameters<typeof chatBskyConvoUpdateRead>[1],
      ),
  "chat.bsky.group.addMembers":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupAddMembers(
        input as Parameters<typeof chatBskyGroupAddMembers>[0],
        requestOptions as Parameters<typeof chatBskyGroupAddMembers>[1],
      ),
  "chat.bsky.group.approveJoinRequest":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupApproveJoinRequest(
        input as Parameters<typeof chatBskyGroupApproveJoinRequest>[0],
        requestOptions as Parameters<typeof chatBskyGroupApproveJoinRequest>[1],
      ),
  "chat.bsky.group.createGroup":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupCreateGroup(
        input as Parameters<typeof chatBskyGroupCreateGroup>[0],
        requestOptions as Parameters<typeof chatBskyGroupCreateGroup>[1],
      ),
  "chat.bsky.group.createJoinLink":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupCreateJoinLink(
        input as Parameters<typeof chatBskyGroupCreateJoinLink>[0],
        requestOptions as Parameters<typeof chatBskyGroupCreateJoinLink>[1],
      ),
  "chat.bsky.group.disableJoinLink":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupDisableJoinLink(
        input as Parameters<typeof chatBskyGroupDisableJoinLink>[0],
        requestOptions as Parameters<typeof chatBskyGroupDisableJoinLink>[1],
      ),
  "chat.bsky.group.editGroup":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupEditGroup(
        input as Parameters<typeof chatBskyGroupEditGroup>[0],
        requestOptions as Parameters<typeof chatBskyGroupEditGroup>[1],
      ),
  "chat.bsky.group.editJoinLink":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupEditJoinLink(
        input as Parameters<typeof chatBskyGroupEditJoinLink>[0],
        requestOptions as Parameters<typeof chatBskyGroupEditJoinLink>[1],
      ),
  "chat.bsky.group.enableJoinLink":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupEnableJoinLink(
        input as Parameters<typeof chatBskyGroupEnableJoinLink>[0],
        requestOptions as Parameters<typeof chatBskyGroupEnableJoinLink>[1],
      ),
  "chat.bsky.group.getJoinLinkPreviews":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyGroupGetJoinLinkPreviews(
        params as Parameters<typeof chatBskyGroupGetJoinLinkPreviews>[0],
        requestOptions as Parameters<typeof chatBskyGroupGetJoinLinkPreviews>[1],
      ),
  "chat.bsky.group.listJoinRequests":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyGroupListJoinRequests(
        params as Parameters<typeof chatBskyGroupListJoinRequests>[0],
        requestOptions as Parameters<typeof chatBskyGroupListJoinRequests>[1],
      ),
  "chat.bsky.group.listMutualGroups":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyGroupListMutualGroups(
        params as Parameters<typeof chatBskyGroupListMutualGroups>[0],
        requestOptions as Parameters<typeof chatBskyGroupListMutualGroups>[1],
      ),
  "chat.bsky.group.rejectJoinRequest":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupRejectJoinRequest(
        input as Parameters<typeof chatBskyGroupRejectJoinRequest>[0],
        requestOptions as Parameters<typeof chatBskyGroupRejectJoinRequest>[1],
      ),
  "chat.bsky.group.removeMembers":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupRemoveMembers(
        input as Parameters<typeof chatBskyGroupRemoveMembers>[0],
        requestOptions as Parameters<typeof chatBskyGroupRemoveMembers>[1],
      ),
  "chat.bsky.group.requestJoin":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupRequestJoin(
        input as Parameters<typeof chatBskyGroupRequestJoin>[0],
        requestOptions as Parameters<typeof chatBskyGroupRequestJoin>[1],
      ),
  "chat.bsky.group.updateJoinRequestsRead":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupUpdateJoinRequestsRead(
        input as Parameters<typeof chatBskyGroupUpdateJoinRequestsRead>[0],
        requestOptions as Parameters<typeof chatBskyGroupUpdateJoinRequestsRead>[1],
      ),
  "chat.bsky.group.withdrawJoinRequest":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyGroupWithdrawJoinRequest(
        input as Parameters<typeof chatBskyGroupWithdrawJoinRequest>[0],
        requestOptions as Parameters<typeof chatBskyGroupWithdrawJoinRequest>[1],
      ),
  "chat.bsky.moderation.getActorMetadata":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyModerationGetActorMetadata(
        params as Parameters<typeof chatBskyModerationGetActorMetadata>[0],
        requestOptions as Parameters<typeof chatBskyModerationGetActorMetadata>[1],
      ),
  "chat.bsky.moderation.getConvo":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyModerationGetConvo(
        params as Parameters<typeof chatBskyModerationGetConvo>[0],
        requestOptions as Parameters<typeof chatBskyModerationGetConvo>[1],
      ),
  "chat.bsky.moderation.getConvoMembers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyModerationGetConvoMembers(
        params as Parameters<typeof chatBskyModerationGetConvoMembers>[0],
        requestOptions as Parameters<typeof chatBskyModerationGetConvoMembers>[1],
      ),
  "chat.bsky.moderation.getConvos":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyModerationGetConvos(
        params as Parameters<typeof chatBskyModerationGetConvos>[0],
        requestOptions as Parameters<typeof chatBskyModerationGetConvos>[1],
      ),
  "chat.bsky.moderation.getMessageContext":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      chatBskyModerationGetMessageContext(
        params as Parameters<typeof chatBskyModerationGetMessageContext>[0],
        requestOptions as Parameters<typeof chatBskyModerationGetMessageContext>[1],
      ),
  "chat.bsky.moderation.updateActorAccess":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyModerationUpdateActorAccess(
        input as Parameters<typeof chatBskyModerationUpdateActorAccess>[0],
        requestOptions as Parameters<typeof chatBskyModerationUpdateActorAccess>[1],
      ),
  "chat.bsky.notification.getPreferences":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      chatBskyNotificationGetPreferences(
        requestOptions as Parameters<typeof chatBskyNotificationGetPreferences>[0],
      ),
  "chat.bsky.notification.putPreferences":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      chatBskyNotificationPutPreferences(
        input as Parameters<typeof chatBskyNotificationPutPreferences>[0],
        requestOptions as Parameters<typeof chatBskyNotificationPutPreferences>[1],
      ),
  "com.atproto.admin.deleteAccount":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminDeleteAccount(
        input as Parameters<typeof comAtprotoAdminDeleteAccount>[0],
        requestOptions as Parameters<typeof comAtprotoAdminDeleteAccount>[1],
      ),
  "com.atproto.admin.disableAccountInvites":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminDisableAccountInvites(
        input as Parameters<typeof comAtprotoAdminDisableAccountInvites>[0],
        requestOptions as Parameters<typeof comAtprotoAdminDisableAccountInvites>[1],
      ),
  "com.atproto.admin.disableInviteCodes":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminDisableInviteCodes(
        input as Parameters<typeof comAtprotoAdminDisableInviteCodes>[0],
        requestOptions as Parameters<typeof comAtprotoAdminDisableInviteCodes>[1],
      ),
  "com.atproto.admin.enableAccountInvites":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminEnableAccountInvites(
        input as Parameters<typeof comAtprotoAdminEnableAccountInvites>[0],
        requestOptions as Parameters<typeof comAtprotoAdminEnableAccountInvites>[1],
      ),
  "com.atproto.admin.getAccountInfo":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoAdminGetAccountInfo(
        params as Parameters<typeof comAtprotoAdminGetAccountInfo>[0],
        requestOptions as Parameters<typeof comAtprotoAdminGetAccountInfo>[1],
      ),
  "com.atproto.admin.getAccountInfos":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoAdminGetAccountInfos(
        params as Parameters<typeof comAtprotoAdminGetAccountInfos>[0],
        requestOptions as Parameters<typeof comAtprotoAdminGetAccountInfos>[1],
      ),
  "com.atproto.admin.getInviteCodes":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoAdminGetInviteCodes(
        params as Parameters<typeof comAtprotoAdminGetInviteCodes>[0],
        requestOptions as Parameters<typeof comAtprotoAdminGetInviteCodes>[1],
      ),
  "com.atproto.admin.getSubjectStatus":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoAdminGetSubjectStatus(
        params as Parameters<typeof comAtprotoAdminGetSubjectStatus>[0],
        requestOptions as Parameters<typeof comAtprotoAdminGetSubjectStatus>[1],
      ),
  "com.atproto.admin.searchAccounts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoAdminSearchAccounts(
        params as Parameters<typeof comAtprotoAdminSearchAccounts>[0],
        requestOptions as Parameters<typeof comAtprotoAdminSearchAccounts>[1],
      ),
  "com.atproto.admin.sendEmail":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminSendEmail(
        input as Parameters<typeof comAtprotoAdminSendEmail>[0],
        requestOptions as Parameters<typeof comAtprotoAdminSendEmail>[1],
      ),
  "com.atproto.admin.updateAccountEmail":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminUpdateAccountEmail(
        input as Parameters<typeof comAtprotoAdminUpdateAccountEmail>[0],
        requestOptions as Parameters<typeof comAtprotoAdminUpdateAccountEmail>[1],
      ),
  "com.atproto.admin.updateAccountHandle":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminUpdateAccountHandle(
        input as Parameters<typeof comAtprotoAdminUpdateAccountHandle>[0],
        requestOptions as Parameters<typeof comAtprotoAdminUpdateAccountHandle>[1],
      ),
  "com.atproto.admin.updateAccountPassword":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminUpdateAccountPassword(
        input as Parameters<typeof comAtprotoAdminUpdateAccountPassword>[0],
        requestOptions as Parameters<typeof comAtprotoAdminUpdateAccountPassword>[1],
      ),
  "com.atproto.admin.updateAccountSigningKey":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminUpdateAccountSigningKey(
        input as Parameters<typeof comAtprotoAdminUpdateAccountSigningKey>[0],
        requestOptions as Parameters<typeof comAtprotoAdminUpdateAccountSigningKey>[1],
      ),
  "com.atproto.admin.updateSubjectStatus":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoAdminUpdateSubjectStatus(
        input as Parameters<typeof comAtprotoAdminUpdateSubjectStatus>[0],
        requestOptions as Parameters<typeof comAtprotoAdminUpdateSubjectStatus>[1],
      ),
  "com.atproto.identity.getRecommendedDidCredentials":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoIdentityGetRecommendedDidCredentials(
        requestOptions as Parameters<typeof comAtprotoIdentityGetRecommendedDidCredentials>[0],
      ),
  "com.atproto.identity.refreshIdentity":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoIdentityRefreshIdentity(
        input as Parameters<typeof comAtprotoIdentityRefreshIdentity>[0],
        requestOptions as Parameters<typeof comAtprotoIdentityRefreshIdentity>[1],
      ),
  "com.atproto.identity.requestPlcOperationSignature":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoIdentityRequestPlcOperationSignature(
        requestOptions as Parameters<typeof comAtprotoIdentityRequestPlcOperationSignature>[0],
      ),
  "com.atproto.identity.resolveDid":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoIdentityResolveDid(
        params as Parameters<typeof comAtprotoIdentityResolveDid>[0],
        requestOptions as Parameters<typeof comAtprotoIdentityResolveDid>[1],
      ),
  "com.atproto.identity.resolveHandle":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoIdentityResolveHandle(
        params as Parameters<typeof comAtprotoIdentityResolveHandle>[0],
        requestOptions as Parameters<typeof comAtprotoIdentityResolveHandle>[1],
      ),
  "com.atproto.identity.resolveIdentity":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoIdentityResolveIdentity(
        params as Parameters<typeof comAtprotoIdentityResolveIdentity>[0],
        requestOptions as Parameters<typeof comAtprotoIdentityResolveIdentity>[1],
      ),
  "com.atproto.identity.signPlcOperation":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoIdentitySignPlcOperation(
        input as Parameters<typeof comAtprotoIdentitySignPlcOperation>[0],
        requestOptions as Parameters<typeof comAtprotoIdentitySignPlcOperation>[1],
      ),
  "com.atproto.identity.submitPlcOperation":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoIdentitySubmitPlcOperation(
        input as Parameters<typeof comAtprotoIdentitySubmitPlcOperation>[0],
        requestOptions as Parameters<typeof comAtprotoIdentitySubmitPlcOperation>[1],
      ),
  "com.atproto.identity.updateHandle":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoIdentityUpdateHandle(
        input as Parameters<typeof comAtprotoIdentityUpdateHandle>[0],
        requestOptions as Parameters<typeof comAtprotoIdentityUpdateHandle>[1],
      ),
  "com.atproto.label.queryLabels":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoLabelQueryLabels(
        params as Parameters<typeof comAtprotoLabelQueryLabels>[0],
        requestOptions as Parameters<typeof comAtprotoLabelQueryLabels>[1],
      ),
  "com.atproto.lexicon.resolveLexicon":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoLexiconResolveLexicon(
        params as Parameters<typeof comAtprotoLexiconResolveLexicon>[0],
        requestOptions as Parameters<typeof comAtprotoLexiconResolveLexicon>[1],
      ),
  "com.atproto.managedspace.checkAccess":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoManagedspaceCheckAccess(
        params as Parameters<typeof comAtprotoManagedspaceCheckAccess>[0],
        requestOptions as Parameters<typeof comAtprotoManagedspaceCheckAccess>[1],
      ),
  "com.atproto.memberspace.listMembers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoMemberspaceListMembers(
        params as Parameters<typeof comAtprotoMemberspaceListMembers>[0],
        requestOptions as Parameters<typeof comAtprotoMemberspaceListMembers>[1],
      ),
  "com.atproto.memberspace.putMembers":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoMemberspacePutMembers(
        input as Parameters<typeof comAtprotoMemberspacePutMembers>[0],
        requestOptions as Parameters<typeof comAtprotoMemberspacePutMembers>[1],
      ),
  "com.atproto.memberspace.removeMembers":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoMemberspaceRemoveMembers(
        input as Parameters<typeof comAtprotoMemberspaceRemoveMembers>[0],
        requestOptions as Parameters<typeof comAtprotoMemberspaceRemoveMembers>[1],
      ),
  "com.atproto.moderation.createReport":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoModerationCreateReport(
        input as Parameters<typeof comAtprotoModerationCreateReport>[0],
        requestOptions as Parameters<typeof comAtprotoModerationCreateReport>[1],
      ),
  "com.atproto.repo.applyWrites":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoRepoApplyWrites(
        input as Parameters<typeof comAtprotoRepoApplyWrites>[0],
        requestOptions as Parameters<typeof comAtprotoRepoApplyWrites>[1],
      ),
  "com.atproto.repo.createRecord":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoRepoCreateRecord(
        input as Parameters<typeof comAtprotoRepoCreateRecord>[0],
        requestOptions as Parameters<typeof comAtprotoRepoCreateRecord>[1],
      ),
  "com.atproto.repo.deleteRecord":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoRepoDeleteRecord(
        input as Parameters<typeof comAtprotoRepoDeleteRecord>[0],
        requestOptions as Parameters<typeof comAtprotoRepoDeleteRecord>[1],
      ),
  "com.atproto.repo.describeRepo":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoRepoDescribeRepo(
        params as Parameters<typeof comAtprotoRepoDescribeRepo>[0],
        requestOptions as Parameters<typeof comAtprotoRepoDescribeRepo>[1],
      ),
  "com.atproto.repo.getRecord":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoRepoGetRecord(
        params as Parameters<typeof comAtprotoRepoGetRecord>[0],
        requestOptions as Parameters<typeof comAtprotoRepoGetRecord>[1],
      ),
  "com.atproto.repo.importRepo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoRepoImportRepo(
        input as Parameters<typeof comAtprotoRepoImportRepo>[0],
        requestOptions as Parameters<typeof comAtprotoRepoImportRepo>[1],
      ),
  "com.atproto.repo.listMissingBlobs":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoRepoListMissingBlobs(
        params as Parameters<typeof comAtprotoRepoListMissingBlobs>[0],
        requestOptions as Parameters<typeof comAtprotoRepoListMissingBlobs>[1],
      ),
  "com.atproto.repo.listRecords":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoRepoListRecords(
        params as Parameters<typeof comAtprotoRepoListRecords>[0],
        requestOptions as Parameters<typeof comAtprotoRepoListRecords>[1],
      ),
  "com.atproto.repo.putRecord":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoRepoPutRecord(
        input as Parameters<typeof comAtprotoRepoPutRecord>[0],
        requestOptions as Parameters<typeof comAtprotoRepoPutRecord>[1],
      ),
  "com.atproto.repo.uploadBlob":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoRepoUploadBlob(
        input as Parameters<typeof comAtprotoRepoUploadBlob>[0],
        requestOptions as Parameters<typeof comAtprotoRepoUploadBlob>[1],
      ),
  "com.atproto.server.activateAccount":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerActivateAccount(
        requestOptions as Parameters<typeof comAtprotoServerActivateAccount>[0],
      ),
  "com.atproto.server.checkAccountStatus":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerCheckAccountStatus(
        requestOptions as Parameters<typeof comAtprotoServerCheckAccountStatus>[0],
      ),
  "com.atproto.server.confirmEmail":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerConfirmEmail(
        input as Parameters<typeof comAtprotoServerConfirmEmail>[0],
        requestOptions as Parameters<typeof comAtprotoServerConfirmEmail>[1],
      ),
  "com.atproto.server.createAccount":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerCreateAccount(
        input as Parameters<typeof comAtprotoServerCreateAccount>[0],
        requestOptions as Parameters<typeof comAtprotoServerCreateAccount>[1],
      ),
  "com.atproto.server.createAppPassword":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerCreateAppPassword(
        input as Parameters<typeof comAtprotoServerCreateAppPassword>[0],
        requestOptions as Parameters<typeof comAtprotoServerCreateAppPassword>[1],
      ),
  "com.atproto.server.createInviteCode":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerCreateInviteCode(
        input as Parameters<typeof comAtprotoServerCreateInviteCode>[0],
        requestOptions as Parameters<typeof comAtprotoServerCreateInviteCode>[1],
      ),
  "com.atproto.server.createInviteCodes":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerCreateInviteCodes(
        input as Parameters<typeof comAtprotoServerCreateInviteCodes>[0],
        requestOptions as Parameters<typeof comAtprotoServerCreateInviteCodes>[1],
      ),
  "com.atproto.server.createSession":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerCreateSession(
        input as Parameters<typeof comAtprotoServerCreateSession>[0],
        requestOptions as Parameters<typeof comAtprotoServerCreateSession>[1],
      ),
  "com.atproto.server.deactivateAccount":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerDeactivateAccount(
        input as Parameters<typeof comAtprotoServerDeactivateAccount>[0],
        requestOptions as Parameters<typeof comAtprotoServerDeactivateAccount>[1],
      ),
  "com.atproto.server.deleteAccount":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerDeleteAccount(
        input as Parameters<typeof comAtprotoServerDeleteAccount>[0],
        requestOptions as Parameters<typeof comAtprotoServerDeleteAccount>[1],
      ),
  "com.atproto.server.deleteSession":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerDeleteSession(
        requestOptions as Parameters<typeof comAtprotoServerDeleteSession>[0],
      ),
  "com.atproto.server.describeServer":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerDescribeServer(
        requestOptions as Parameters<typeof comAtprotoServerDescribeServer>[0],
      ),
  "com.atproto.server.getAccountInviteCodes":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerGetAccountInviteCodes(
        params as Parameters<typeof comAtprotoServerGetAccountInviteCodes>[0],
        requestOptions as Parameters<typeof comAtprotoServerGetAccountInviteCodes>[1],
      ),
  "com.atproto.server.getServiceAuth":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerGetServiceAuth(
        params as Parameters<typeof comAtprotoServerGetServiceAuth>[0],
        requestOptions as Parameters<typeof comAtprotoServerGetServiceAuth>[1],
      ),
  "com.atproto.server.getSession":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerGetSession(
        requestOptions as Parameters<typeof comAtprotoServerGetSession>[0],
      ),
  "com.atproto.server.listAppPasswords":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerListAppPasswords(
        requestOptions as Parameters<typeof comAtprotoServerListAppPasswords>[0],
      ),
  "com.atproto.server.refreshSession":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerRefreshSession(
        requestOptions as Parameters<typeof comAtprotoServerRefreshSession>[0],
      ),
  "com.atproto.server.requestAccountDelete":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerRequestAccountDelete(
        requestOptions as Parameters<typeof comAtprotoServerRequestAccountDelete>[0],
      ),
  "com.atproto.server.requestEmailConfirmation":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerRequestEmailConfirmation(
        requestOptions as Parameters<typeof comAtprotoServerRequestEmailConfirmation>[0],
      ),
  "com.atproto.server.requestEmailUpdate":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoServerRequestEmailUpdate(
        requestOptions as Parameters<typeof comAtprotoServerRequestEmailUpdate>[0],
      ),
  "com.atproto.server.requestPasswordReset":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerRequestPasswordReset(
        input as Parameters<typeof comAtprotoServerRequestPasswordReset>[0],
        requestOptions as Parameters<typeof comAtprotoServerRequestPasswordReset>[1],
      ),
  "com.atproto.server.reserveKemKey":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerReserveKemKey(
        input as Parameters<typeof comAtprotoServerReserveKemKey>[0],
        requestOptions as Parameters<typeof comAtprotoServerReserveKemKey>[1],
      ),
  "com.atproto.server.reserveSigningKey":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerReserveSigningKey(
        input as Parameters<typeof comAtprotoServerReserveSigningKey>[0],
        requestOptions as Parameters<typeof comAtprotoServerReserveSigningKey>[1],
      ),
  "com.atproto.server.resetPassword":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerResetPassword(
        input as Parameters<typeof comAtprotoServerResetPassword>[0],
        requestOptions as Parameters<typeof comAtprotoServerResetPassword>[1],
      ),
  "com.atproto.server.revokeAppPassword":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerRevokeAppPassword(
        input as Parameters<typeof comAtprotoServerRevokeAppPassword>[0],
        requestOptions as Parameters<typeof comAtprotoServerRevokeAppPassword>[1],
      ),
  "com.atproto.server.updateEmail":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoServerUpdateEmail(
        input as Parameters<typeof comAtprotoServerUpdateEmail>[0],
        requestOptions as Parameters<typeof comAtprotoServerUpdateEmail>[1],
      ),
  "com.atproto.space.applyWrites":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceApplyWrites(
        input as Parameters<typeof comAtprotoSpaceApplyWrites>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceApplyWrites>[1],
      ),
  "com.atproto.space.authorizeSpaceSync":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceAuthorizeSpaceSync(
        input as Parameters<typeof comAtprotoSpaceAuthorizeSpaceSync>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceAuthorizeSpaceSync>[1],
      ),
  "com.atproto.space.clearRecords":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceClearRecords(
        input as Parameters<typeof comAtprotoSpaceClearRecords>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceClearRecords>[1],
      ),
  "com.atproto.space.confirmRegistration":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceConfirmRegistration(
        input as Parameters<typeof comAtprotoSpaceConfirmRegistration>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceConfirmRegistration>[1],
      ),
  "com.atproto.space.createRecord":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceCreateRecord(
        input as Parameters<typeof comAtprotoSpaceCreateRecord>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceCreateRecord>[1],
      ),
  "com.atproto.space.createSpace":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceCreateSpace(
        input as Parameters<typeof comAtprotoSpaceCreateSpace>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceCreateSpace>[1],
      ),
  "com.atproto.space.deleteRecord":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceDeleteRecord(
        input as Parameters<typeof comAtprotoSpaceDeleteRecord>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceDeleteRecord>[1],
      ),
  "com.atproto.space.deleteSpace":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceDeleteSpace(
        input as Parameters<typeof comAtprotoSpaceDeleteSpace>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceDeleteSpace>[1],
      ),
  "com.atproto.space.exportSpaceMeta":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceExportSpaceMeta(
        params as Parameters<typeof comAtprotoSpaceExportSpaceMeta>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceExportSpaceMeta>[1],
      ),
  "com.atproto.space.getBlob":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceGetBlob(
        params as Parameters<typeof comAtprotoSpaceGetBlob>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceGetBlob>[1],
      ),
  "com.atproto.space.getDelegationToken":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceGetDelegationToken(
        params as Parameters<typeof comAtprotoSpaceGetDelegationToken>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceGetDelegationToken>[1],
      ),
  "com.atproto.space.getLatestCommit":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceGetLatestCommit(
        params as Parameters<typeof comAtprotoSpaceGetLatestCommit>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceGetLatestCommit>[1],
      ),
  "com.atproto.space.getRecord":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceGetRecord(
        params as Parameters<typeof comAtprotoSpaceGetRecord>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceGetRecord>[1],
      ),
  "com.atproto.space.getRepo":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceGetRepo(
        params as Parameters<typeof comAtprotoSpaceGetRepo>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceGetRepo>[1],
      ),
  "com.atproto.space.getSpace":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceGetSpace(
        params as Parameters<typeof comAtprotoSpaceGetSpace>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceGetSpace>[1],
      ),
  "com.atproto.space.importRepo":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceImportRepo(
        input as Parameters<typeof comAtprotoSpaceImportRepo>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceImportRepo>[1],
      ),
  "com.atproto.space.importSpaceMeta":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceImportSpaceMeta(
        input as Parameters<typeof comAtprotoSpaceImportSpaceMeta>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceImportSpaceMeta>[1],
      ),
  "com.atproto.space.listBlobs":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceListBlobs(
        params as Parameters<typeof comAtprotoSpaceListBlobs>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceListBlobs>[1],
      ),
  "com.atproto.space.listRecords":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceListRecords(
        params as Parameters<typeof comAtprotoSpaceListRecords>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceListRecords>[1],
      ),
  "com.atproto.space.listRepoOps":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceListRepoOps(
        params as Parameters<typeof comAtprotoSpaceListRepoOps>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceListRepoOps>[1],
      ),
  "com.atproto.space.listSpaces":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceListSpaces(
        params as Parameters<typeof comAtprotoSpaceListSpaces>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceListSpaces>[1],
      ),
  "com.atproto.space.listWriters":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSpaceListWriters(
        params as Parameters<typeof comAtprotoSpaceListWriters>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceListWriters>[1],
      ),
  "com.atproto.space.notifyCredentialsRevoked":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceNotifyCredentialsRevoked(
        input as Parameters<typeof comAtprotoSpaceNotifyCredentialsRevoked>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceNotifyCredentialsRevoked>[1],
      ),
  "com.atproto.space.notifyRepoUpdate":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceNotifyRepoUpdate(
        input as Parameters<typeof comAtprotoSpaceNotifyRepoUpdate>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceNotifyRepoUpdate>[1],
      ),
  "com.atproto.space.notifySpaceUpdate":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceNotifySpaceUpdate(
        input as Parameters<typeof comAtprotoSpaceNotifySpaceUpdate>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceNotifySpaceUpdate>[1],
      ),
  "com.atproto.space.putRecord":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpacePutRecord(
        input as Parameters<typeof comAtprotoSpacePutRecord>[0],
        requestOptions as Parameters<typeof comAtprotoSpacePutRecord>[1],
      ),
  "com.atproto.space.removeWriter":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceRemoveWriter(
        input as Parameters<typeof comAtprotoSpaceRemoveWriter>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceRemoveWriter>[1],
      ),
  "com.atproto.space.updateSpace":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSpaceUpdateSpace(
        input as Parameters<typeof comAtprotoSpaceUpdateSpace>[0],
        requestOptions as Parameters<typeof comAtprotoSpaceUpdateSpace>[1],
      ),
  "com.atproto.sync.getBlob":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetBlob(
        params as Parameters<typeof comAtprotoSyncGetBlob>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetBlob>[1],
      ),
  "com.atproto.sync.getBlocks":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetBlocks(
        params as Parameters<typeof comAtprotoSyncGetBlocks>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetBlocks>[1],
      ),
  "com.atproto.sync.getCheckout":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetCheckout(
        params as Parameters<typeof comAtprotoSyncGetCheckout>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetCheckout>[1],
      ),
  "com.atproto.sync.getHead":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetHead(
        params as Parameters<typeof comAtprotoSyncGetHead>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetHead>[1],
      ),
  "com.atproto.sync.getHostStatus":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetHostStatus(
        params as Parameters<typeof comAtprotoSyncGetHostStatus>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetHostStatus>[1],
      ),
  "com.atproto.sync.getLatestCommit":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetLatestCommit(
        params as Parameters<typeof comAtprotoSyncGetLatestCommit>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetLatestCommit>[1],
      ),
  "com.atproto.sync.getRecord":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetRecord(
        params as Parameters<typeof comAtprotoSyncGetRecord>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetRecord>[1],
      ),
  "com.atproto.sync.getRepo":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetRepo(
        params as Parameters<typeof comAtprotoSyncGetRepo>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetRepo>[1],
      ),
  "com.atproto.sync.getRepoStatus":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncGetRepoStatus(
        params as Parameters<typeof comAtprotoSyncGetRepoStatus>[0],
        requestOptions as Parameters<typeof comAtprotoSyncGetRepoStatus>[1],
      ),
  "com.atproto.sync.listBlobs":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncListBlobs(
        params as Parameters<typeof comAtprotoSyncListBlobs>[0],
        requestOptions as Parameters<typeof comAtprotoSyncListBlobs>[1],
      ),
  "com.atproto.sync.listHosts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncListHosts(
        params as Parameters<typeof comAtprotoSyncListHosts>[0],
        requestOptions as Parameters<typeof comAtprotoSyncListHosts>[1],
      ),
  "com.atproto.sync.listRepos":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncListRepos(
        params as Parameters<typeof comAtprotoSyncListRepos>[0],
        requestOptions as Parameters<typeof comAtprotoSyncListRepos>[1],
      ),
  "com.atproto.sync.listReposByCollection":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoSyncListReposByCollection(
        params as Parameters<typeof comAtprotoSyncListReposByCollection>[0],
        requestOptions as Parameters<typeof comAtprotoSyncListReposByCollection>[1],
      ),
  "com.atproto.sync.notifyOfUpdate":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSyncNotifyOfUpdate(
        input as Parameters<typeof comAtprotoSyncNotifyOfUpdate>[0],
        requestOptions as Parameters<typeof comAtprotoSyncNotifyOfUpdate>[1],
      ),
  "com.atproto.sync.requestCrawl":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoSyncRequestCrawl(
        input as Parameters<typeof comAtprotoSyncRequestCrawl>[0],
        requestOptions as Parameters<typeof comAtprotoSyncRequestCrawl>[1],
      ),
  "com.atproto.temp.addReservedHandle":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoTempAddReservedHandle(
        input as Parameters<typeof comAtprotoTempAddReservedHandle>[0],
        requestOptions as Parameters<typeof comAtprotoTempAddReservedHandle>[1],
      ),
  "com.atproto.temp.checkHandleAvailability":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoTempCheckHandleAvailability(
        params as Parameters<typeof comAtprotoTempCheckHandleAvailability>[0],
        requestOptions as Parameters<typeof comAtprotoTempCheckHandleAvailability>[1],
      ),
  "com.atproto.temp.checkSignupQueue":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      comAtprotoTempCheckSignupQueue(
        requestOptions as Parameters<typeof comAtprotoTempCheckSignupQueue>[0],
      ),
  "com.atproto.temp.dereferenceScope":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoTempDereferenceScope(
        params as Parameters<typeof comAtprotoTempDereferenceScope>[0],
        requestOptions as Parameters<typeof comAtprotoTempDereferenceScope>[1],
      ),
  "com.atproto.temp.fetchLabels":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      comAtprotoTempFetchLabels(
        params as Parameters<typeof comAtprotoTempFetchLabels>[0],
        requestOptions as Parameters<typeof comAtprotoTempFetchLabels>[1],
      ),
  "com.atproto.temp.requestPhoneVerification":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoTempRequestPhoneVerification(
        input as Parameters<typeof comAtprotoTempRequestPhoneVerification>[0],
        requestOptions as Parameters<typeof comAtprotoTempRequestPhoneVerification>[1],
      ),
  "com.atproto.temp.revokeAccountCredentials":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      comAtprotoTempRevokeAccountCredentials(
        input as Parameters<typeof comAtprotoTempRevokeAccountCredentials>[0],
        requestOptions as Parameters<typeof comAtprotoTempRevokeAccountCredentials>[1],
      ),
  "tools.ozone.communication.createTemplate":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneCommunicationCreateTemplate(
        input as Parameters<typeof toolsOzoneCommunicationCreateTemplate>[0],
        requestOptions as Parameters<typeof toolsOzoneCommunicationCreateTemplate>[1],
      ),
  "tools.ozone.communication.deleteTemplate":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneCommunicationDeleteTemplate(
        input as Parameters<typeof toolsOzoneCommunicationDeleteTemplate>[0],
        requestOptions as Parameters<typeof toolsOzoneCommunicationDeleteTemplate>[1],
      ),
  "tools.ozone.communication.listTemplates":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneCommunicationListTemplates(
        requestOptions as Parameters<typeof toolsOzoneCommunicationListTemplates>[0],
      ),
  "tools.ozone.communication.updateTemplate":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneCommunicationUpdateTemplate(
        input as Parameters<typeof toolsOzoneCommunicationUpdateTemplate>[0],
        requestOptions as Parameters<typeof toolsOzoneCommunicationUpdateTemplate>[1],
      ),
  "tools.ozone.hosting.getAccountHistory":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneHostingGetAccountHistory(
        params as Parameters<typeof toolsOzoneHostingGetAccountHistory>[0],
        requestOptions as Parameters<typeof toolsOzoneHostingGetAccountHistory>[1],
      ),
  "tools.ozone.inbox.appealActionedSubject":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneInboxAppealActionedSubject(
        input as Parameters<typeof toolsOzoneInboxAppealActionedSubject>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxAppealActionedSubject>[1],
      ),
  "tools.ozone.inbox.getAccountStatus":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxGetAccountStatus(
        params as Parameters<typeof toolsOzoneInboxGetAccountStatus>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxGetAccountStatus>[1],
      ),
  "tools.ozone.inbox.getActionedSubject":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxGetActionedSubject(
        params as Parameters<typeof toolsOzoneInboxGetActionedSubject>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxGetActionedSubject>[1],
      ),
  "tools.ozone.inbox.getNotificationPreferences":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxGetNotificationPreferences(
        params as Parameters<typeof toolsOzoneInboxGetNotificationPreferences>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxGetNotificationPreferences>[1],
      ),
  "tools.ozone.inbox.getReport":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxGetReport(
        params as Parameters<typeof toolsOzoneInboxGetReport>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxGetReport>[1],
      ),
  "tools.ozone.inbox.getUnreadCount":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxGetUnreadCount(
        params as Parameters<typeof toolsOzoneInboxGetUnreadCount>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxGetUnreadCount>[1],
      ),
  "tools.ozone.inbox.listActionedSubjects":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxListActionedSubjects(
        params as Parameters<typeof toolsOzoneInboxListActionedSubjects>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxListActionedSubjects>[1],
      ),
  "tools.ozone.inbox.listNotifications":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxListNotifications(
        params as Parameters<typeof toolsOzoneInboxListNotifications>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxListNotifications>[1],
      ),
  "tools.ozone.inbox.listReports":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneInboxListReports(
        params as Parameters<typeof toolsOzoneInboxListReports>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxListReports>[1],
      ),
  "tools.ozone.inbox.putNotificationPreferences":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneInboxPutNotificationPreferences(
        input as Parameters<typeof toolsOzoneInboxPutNotificationPreferences>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxPutNotificationPreferences>[1],
      ),
  "tools.ozone.inbox.updateSeen":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneInboxUpdateSeen(
        input as Parameters<typeof toolsOzoneInboxUpdateSeen>[0],
        requestOptions as Parameters<typeof toolsOzoneInboxUpdateSeen>[1],
      ),
  "tools.ozone.moderation.cancelScheduledActions":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneModerationCancelScheduledActions(
        input as Parameters<typeof toolsOzoneModerationCancelScheduledActions>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationCancelScheduledActions>[1],
      ),
  "tools.ozone.moderation.emitEvent":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneModerationEmitEvent(
        input as Parameters<typeof toolsOzoneModerationEmitEvent>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationEmitEvent>[1],
      ),
  "tools.ozone.moderation.emitEvents":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneModerationEmitEvents(
        input as Parameters<typeof toolsOzoneModerationEmitEvents>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationEmitEvents>[1],
      ),
  "tools.ozone.moderation.getAccountPreferences":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetAccountPreferences(
        params as Parameters<typeof toolsOzoneModerationGetAccountPreferences>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetAccountPreferences>[1],
      ),
  "tools.ozone.moderation.getAccountTimeline":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetAccountTimeline(
        params as Parameters<typeof toolsOzoneModerationGetAccountTimeline>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetAccountTimeline>[1],
      ),
  "tools.ozone.moderation.getEvent":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetEvent(
        params as Parameters<typeof toolsOzoneModerationGetEvent>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetEvent>[1],
      ),
  "tools.ozone.moderation.getRecord":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetRecord(
        params as Parameters<typeof toolsOzoneModerationGetRecord>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetRecord>[1],
      ),
  "tools.ozone.moderation.getRecords":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetRecords(
        params as Parameters<typeof toolsOzoneModerationGetRecords>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetRecords>[1],
      ),
  "tools.ozone.moderation.getRepo":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetRepo(
        params as Parameters<typeof toolsOzoneModerationGetRepo>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetRepo>[1],
      ),
  "tools.ozone.moderation.getReporterStats":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetReporterStats(
        params as Parameters<typeof toolsOzoneModerationGetReporterStats>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetReporterStats>[1],
      ),
  "tools.ozone.moderation.getRepos":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetRepos(
        params as Parameters<typeof toolsOzoneModerationGetRepos>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetRepos>[1],
      ),
  "tools.ozone.moderation.getSubjects":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationGetSubjects(
        params as Parameters<typeof toolsOzoneModerationGetSubjects>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationGetSubjects>[1],
      ),
  "tools.ozone.moderation.listScheduledActions":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneModerationListScheduledActions(
        input as Parameters<typeof toolsOzoneModerationListScheduledActions>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationListScheduledActions>[1],
      ),
  "tools.ozone.moderation.queryEvents":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationQueryEvents(
        params as Parameters<typeof toolsOzoneModerationQueryEvents>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationQueryEvents>[1],
      ),
  "tools.ozone.moderation.queryStatuses":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationQueryStatuses(
        params as Parameters<typeof toolsOzoneModerationQueryStatuses>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationQueryStatuses>[1],
      ),
  "tools.ozone.moderation.scheduleAction":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneModerationScheduleAction(
        input as Parameters<typeof toolsOzoneModerationScheduleAction>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationScheduleAction>[1],
      ),
  "tools.ozone.moderation.searchRepos":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneModerationSearchRepos(
        params as Parameters<typeof toolsOzoneModerationSearchRepos>[0],
        requestOptions as Parameters<typeof toolsOzoneModerationSearchRepos>[1],
      ),
  "tools.ozone.queue.assignModerator":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneQueueAssignModerator(
        input as Parameters<typeof toolsOzoneQueueAssignModerator>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueAssignModerator>[1],
      ),
  "tools.ozone.queue.createQueue":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneQueueCreateQueue(
        input as Parameters<typeof toolsOzoneQueueCreateQueue>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueCreateQueue>[1],
      ),
  "tools.ozone.queue.deleteQueue":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneQueueDeleteQueue(
        input as Parameters<typeof toolsOzoneQueueDeleteQueue>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueDeleteQueue>[1],
      ),
  "tools.ozone.queue.getAssignments":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneQueueGetAssignments(
        params as Parameters<typeof toolsOzoneQueueGetAssignments>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueGetAssignments>[1],
      ),
  "tools.ozone.queue.listQueues":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneQueueListQueues(
        params as Parameters<typeof toolsOzoneQueueListQueues>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueListQueues>[1],
      ),
  "tools.ozone.queue.routeReports":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneQueueRouteReports(
        input as Parameters<typeof toolsOzoneQueueRouteReports>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueRouteReports>[1],
      ),
  "tools.ozone.queue.unassignModerator":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneQueueUnassignModerator(
        input as Parameters<typeof toolsOzoneQueueUnassignModerator>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueUnassignModerator>[1],
      ),
  "tools.ozone.queue.updateQueue":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneQueueUpdateQueue(
        input as Parameters<typeof toolsOzoneQueueUpdateQueue>[0],
        requestOptions as Parameters<typeof toolsOzoneQueueUpdateQueue>[1],
      ),
  "tools.ozone.report.assignModerator":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneReportAssignModerator(
        input as Parameters<typeof toolsOzoneReportAssignModerator>[0],
        requestOptions as Parameters<typeof toolsOzoneReportAssignModerator>[1],
      ),
  "tools.ozone.report.closeReport":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneReportCloseReport(
        input as Parameters<typeof toolsOzoneReportCloseReport>[0],
        requestOptions as Parameters<typeof toolsOzoneReportCloseReport>[1],
      ),
  "tools.ozone.report.closeReports":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneReportCloseReports(
        input as Parameters<typeof toolsOzoneReportCloseReports>[0],
        requestOptions as Parameters<typeof toolsOzoneReportCloseReports>[1],
      ),
  "tools.ozone.report.createActivity":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneReportCreateActivity(
        input as Parameters<typeof toolsOzoneReportCreateActivity>[0],
        requestOptions as Parameters<typeof toolsOzoneReportCreateActivity>[1],
      ),
  "tools.ozone.report.getAssignments":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportGetAssignments(
        params as Parameters<typeof toolsOzoneReportGetAssignments>[0],
        requestOptions as Parameters<typeof toolsOzoneReportGetAssignments>[1],
      ),
  "tools.ozone.report.getHistoricalStats":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportGetHistoricalStats(
        params as Parameters<typeof toolsOzoneReportGetHistoricalStats>[0],
        requestOptions as Parameters<typeof toolsOzoneReportGetHistoricalStats>[1],
      ),
  "tools.ozone.report.getLatestReport":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportGetLatestReport(
        requestOptions as Parameters<typeof toolsOzoneReportGetLatestReport>[0],
      ),
  "tools.ozone.report.getLiveStats":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportGetLiveStats(
        params as Parameters<typeof toolsOzoneReportGetLiveStats>[0],
        requestOptions as Parameters<typeof toolsOzoneReportGetLiveStats>[1],
      ),
  "tools.ozone.report.getReport":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportGetReport(
        params as Parameters<typeof toolsOzoneReportGetReport>[0],
        requestOptions as Parameters<typeof toolsOzoneReportGetReport>[1],
      ),
  "tools.ozone.report.getStatGroupDetails":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportGetStatGroupDetails(
        params as Parameters<typeof toolsOzoneReportGetStatGroupDetails>[0],
        requestOptions as Parameters<typeof toolsOzoneReportGetStatGroupDetails>[1],
      ),
  "tools.ozone.report.listActivities":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportListActivities(
        params as Parameters<typeof toolsOzoneReportListActivities>[0],
        requestOptions as Parameters<typeof toolsOzoneReportListActivities>[1],
      ),
  "tools.ozone.report.queryActivities":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportQueryActivities(
        params as Parameters<typeof toolsOzoneReportQueryActivities>[0],
        requestOptions as Parameters<typeof toolsOzoneReportQueryActivities>[1],
      ),
  "tools.ozone.report.queryModeratorActivity":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportQueryModeratorActivity(
        params as Parameters<typeof toolsOzoneReportQueryModeratorActivity>[0],
        requestOptions as Parameters<typeof toolsOzoneReportQueryModeratorActivity>[1],
      ),
  "tools.ozone.report.queryReports":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneReportQueryReports(
        params as Parameters<typeof toolsOzoneReportQueryReports>[0],
        requestOptions as Parameters<typeof toolsOzoneReportQueryReports>[1],
      ),
  "tools.ozone.report.reassignQueue":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneReportReassignQueue(
        input as Parameters<typeof toolsOzoneReportReassignQueue>[0],
        requestOptions as Parameters<typeof toolsOzoneReportReassignQueue>[1],
      ),
  "tools.ozone.report.refreshStats":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneReportRefreshStats(
        input as Parameters<typeof toolsOzoneReportRefreshStats>[0],
        requestOptions as Parameters<typeof toolsOzoneReportRefreshStats>[1],
      ),
  "tools.ozone.report.unassignModerator":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneReportUnassignModerator(
        input as Parameters<typeof toolsOzoneReportUnassignModerator>[0],
        requestOptions as Parameters<typeof toolsOzoneReportUnassignModerator>[1],
      ),
  "tools.ozone.safelink.addRule":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSafelinkAddRule(
        input as Parameters<typeof toolsOzoneSafelinkAddRule>[0],
        requestOptions as Parameters<typeof toolsOzoneSafelinkAddRule>[1],
      ),
  "tools.ozone.safelink.queryEvents":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSafelinkQueryEvents(
        input as Parameters<typeof toolsOzoneSafelinkQueryEvents>[0],
        requestOptions as Parameters<typeof toolsOzoneSafelinkQueryEvents>[1],
      ),
  "tools.ozone.safelink.queryRules":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSafelinkQueryRules(
        input as Parameters<typeof toolsOzoneSafelinkQueryRules>[0],
        requestOptions as Parameters<typeof toolsOzoneSafelinkQueryRules>[1],
      ),
  "tools.ozone.safelink.removeRule":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSafelinkRemoveRule(
        input as Parameters<typeof toolsOzoneSafelinkRemoveRule>[0],
        requestOptions as Parameters<typeof toolsOzoneSafelinkRemoveRule>[1],
      ),
  "tools.ozone.safelink.syncSource":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSafelinkSyncSource(
        input as Parameters<typeof toolsOzoneSafelinkSyncSource>[0],
        requestOptions as Parameters<typeof toolsOzoneSafelinkSyncSource>[1],
      ),
  "tools.ozone.safelink.updateRule":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSafelinkUpdateRule(
        input as Parameters<typeof toolsOzoneSafelinkUpdateRule>[0],
        requestOptions as Parameters<typeof toolsOzoneSafelinkUpdateRule>[1],
      ),
  "tools.ozone.server.getCapabilities":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneServerGetCapabilities(
        requestOptions as Parameters<typeof toolsOzoneServerGetCapabilities>[0],
      ),
  "tools.ozone.server.getConfig":
    async (
      _params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneServerGetConfig(
        requestOptions as Parameters<typeof toolsOzoneServerGetConfig>[0],
      ),
  "tools.ozone.set.addValues":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSetAddValues(
        input as Parameters<typeof toolsOzoneSetAddValues>[0],
        requestOptions as Parameters<typeof toolsOzoneSetAddValues>[1],
      ),
  "tools.ozone.set.deleteSet":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSetDeleteSet(
        input as Parameters<typeof toolsOzoneSetDeleteSet>[0],
        requestOptions as Parameters<typeof toolsOzoneSetDeleteSet>[1],
      ),
  "tools.ozone.set.deleteValues":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSetDeleteValues(
        input as Parameters<typeof toolsOzoneSetDeleteValues>[0],
        requestOptions as Parameters<typeof toolsOzoneSetDeleteValues>[1],
      ),
  "tools.ozone.set.getValues":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneSetGetValues(
        params as Parameters<typeof toolsOzoneSetGetValues>[0],
        requestOptions as Parameters<typeof toolsOzoneSetGetValues>[1],
      ),
  "tools.ozone.set.querySets":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneSetQuerySets(
        params as Parameters<typeof toolsOzoneSetQuerySets>[0],
        requestOptions as Parameters<typeof toolsOzoneSetQuerySets>[1],
      ),
  "tools.ozone.set.upsertSet":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSetUpsertSet(
        input as Parameters<typeof toolsOzoneSetUpsertSet>[0],
        requestOptions as Parameters<typeof toolsOzoneSetUpsertSet>[1],
      ),
  "tools.ozone.setting.listOptions":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneSettingListOptions(
        params as Parameters<typeof toolsOzoneSettingListOptions>[0],
        requestOptions as Parameters<typeof toolsOzoneSettingListOptions>[1],
      ),
  "tools.ozone.setting.removeOptions":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSettingRemoveOptions(
        input as Parameters<typeof toolsOzoneSettingRemoveOptions>[0],
        requestOptions as Parameters<typeof toolsOzoneSettingRemoveOptions>[1],
      ),
  "tools.ozone.setting.upsertOption":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneSettingUpsertOption(
        input as Parameters<typeof toolsOzoneSettingUpsertOption>[0],
        requestOptions as Parameters<typeof toolsOzoneSettingUpsertOption>[1],
      ),
  "tools.ozone.signature.findCorrelation":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneSignatureFindCorrelation(
        params as Parameters<typeof toolsOzoneSignatureFindCorrelation>[0],
        requestOptions as Parameters<typeof toolsOzoneSignatureFindCorrelation>[1],
      ),
  "tools.ozone.signature.findRelatedAccounts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneSignatureFindRelatedAccounts(
        params as Parameters<typeof toolsOzoneSignatureFindRelatedAccounts>[0],
        requestOptions as Parameters<typeof toolsOzoneSignatureFindRelatedAccounts>[1],
      ),
  "tools.ozone.signature.searchAccounts":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneSignatureSearchAccounts(
        params as Parameters<typeof toolsOzoneSignatureSearchAccounts>[0],
        requestOptions as Parameters<typeof toolsOzoneSignatureSearchAccounts>[1],
      ),
  "tools.ozone.team.addMember":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneTeamAddMember(
        input as Parameters<typeof toolsOzoneTeamAddMember>[0],
        requestOptions as Parameters<typeof toolsOzoneTeamAddMember>[1],
      ),
  "tools.ozone.team.deleteMember":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneTeamDeleteMember(
        input as Parameters<typeof toolsOzoneTeamDeleteMember>[0],
        requestOptions as Parameters<typeof toolsOzoneTeamDeleteMember>[1],
      ),
  "tools.ozone.team.listMembers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneTeamListMembers(
        params as Parameters<typeof toolsOzoneTeamListMembers>[0],
        requestOptions as Parameters<typeof toolsOzoneTeamListMembers>[1],
      ),
  "tools.ozone.team.listOnlineMembers":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneTeamListOnlineMembers(
        params as Parameters<typeof toolsOzoneTeamListOnlineMembers>[0],
        requestOptions as Parameters<typeof toolsOzoneTeamListOnlineMembers>[1],
      ),
  "tools.ozone.team.updateMember":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneTeamUpdateMember(
        input as Parameters<typeof toolsOzoneTeamUpdateMember>[0],
        requestOptions as Parameters<typeof toolsOzoneTeamUpdateMember>[1],
      ),
  "tools.ozone.verification.grantVerifications":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneVerificationGrantVerifications(
        input as Parameters<typeof toolsOzoneVerificationGrantVerifications>[0],
        requestOptions as Parameters<typeof toolsOzoneVerificationGrantVerifications>[1],
      ),
  "tools.ozone.verification.listVerifications":
    async (
      params,
      _input,
      requestOptions,
    ) =>
      toolsOzoneVerificationListVerifications(
        params as Parameters<typeof toolsOzoneVerificationListVerifications>[0],
        requestOptions as Parameters<typeof toolsOzoneVerificationListVerifications>[1],
      ),
  "tools.ozone.verification.revokeVerifications":
    async (
      _params,
      input,
      requestOptions,
    ) =>
      toolsOzoneVerificationRevokeVerifications(
        input as Parameters<typeof toolsOzoneVerificationRevokeVerifications>[0],
        requestOptions as Parameters<typeof toolsOzoneVerificationRevokeVerifications>[1],
      ),
} satisfies OperationMap;
