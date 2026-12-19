
const portfolioFetch = async (..._args) => { throw new Error('Network disabled in this source snapshot.'); };
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const AuthContext = createContext();

const API_URL = "https://example.invalid";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(true);
  const [accessToken, setAccessToken] = useState(null);

  const restoreStarted = useRef(false);
  const refreshPromiseRef = useRef(null);

  // --------------------------------------------------
  // REFRESH ACCESS TOKEN
  // --------------------------------------------------

  const refreshSession = async () => {
    if (refreshPromiseRef.current) {
      return refreshPromiseRef.current;
    }

    const refreshPromise = (async () => {
      try {
        const controller = new AbortController();

        const timeout = setTimeout(() => {
          controller.abort();
        }, 15000);

        const response = await portfolioFetch(
          `${API_URL}/auth/refresh`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            signal: controller.signal,
          }
        );

        clearTimeout(timeout);

        let data = null;

        try {
          data = await response.json();
        } catch {
          data = null;
        }

        if (!response.ok) {
          throw new Error(
            data?.message ||
              data?.error ||
              "Session refresh failed."
          );
        }

        const newAccessToken =
          data?.accessToken;

        if (!newAccessToken) {
          throw new Error(
            "Refresh response did not contain an access token."
          );
        }

        setAccessToken(newAccessToken);

        return newAccessToken;
      } catch {
        setAccessToken(null);
        setUser(null);
        setOtpVerified(false);

        return null;
      } finally {
        refreshPromiseRef.current = null;
      }
    })();

    refreshPromiseRef.current =
      refreshPromise;

    return refreshPromise;
  };

  // --------------------------------------------------
  // API REQUEST
  // --------------------------------------------------

  const apiRequest = async (
    endpoint,
    options = {},
    tokenOverride = null,
    hasRetried = false
  ) => {
    const token =
      tokenOverride || accessToken;

    const isFormData =
      options.body instanceof FormData;

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 15000);

    let response;

    try {
      response = await portfolioFetch(
        `${API_URL}${endpoint}`,
        {
          ...options,
          credentials: "include",
          signal: controller.signal,

          headers: {
            ...(isFormData
              ? {}
              : {
                  "Content-Type":
                    "application/json",
                }),

            ...(token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {}),

            ...(options.headers || {}),
          },
        }
      );
    } catch (error) {
      if (error?.name === "AbortError") {
        throw new Error(
          "Request timed out. The server did not respond."
        );
      }

      throw error;
    } finally {
      clearTimeout(timeout);
    }

    let data = null;

    try {
      data = await response.json();
    } catch {
      data = null;
    }

    // --------------------------------------------------
    // ACCESS TOKEN EXPIRED / INVALID
    // --------------------------------------------------

    if (
      response.status === 401 &&
      !hasRetried &&
      endpoint !== "/auth/refresh" &&
      endpoint !== "/auth/login" &&
      endpoint !== "/auth/register" &&
      endpoint !== "/auth/verify-email" &&
      endpoint !== "/auth/resend-verification" &&
      endpoint !== "/auth/forgot-password" &&
      endpoint !== "/auth/reset-password" &&
      endpoint !== "/auth/logout"
    ) {
      const newAccessToken =
        await refreshSession();

      if (newAccessToken) {
        return await apiRequest(
          endpoint,
          options,
          newAccessToken,
          true
        );
      }
    }

    // --------------------------------------------------
    // NORMAL API ERROR
    // --------------------------------------------------

    if (!response.ok) {
      const message =
        data?.message ||
        data?.error ||
        "Something went wrong.";

      throw new Error(
        Array.isArray(message)
          ? message.join(", ")
          : message
      );
    }

    return data;
  };

  // --------------------------------------------------
  // NORMALIZE USER
  // --------------------------------------------------

  const normalizeUser = (
    backendUser
  ) => {
    if (!backendUser) {
      return null;
    }

    return {
      id: backendUser.id,
      email: backendUser.email,

      role: backendUser.role,
      backendRole: backendUser.role,

      status: backendUser.status,
      companyId: backendUser.companyId,

      createdAt:
        backendUser.createdAt,

      updatedAt:
        backendUser.updatedAt,

      firstName: "",
      lastName: "",
      company: "",
      jobTitle: "",

      phone: "",
      mobilePhone: "",
      businessPhone: "",

      birthDate: "",
      insuranceNumber: "",
      cardCoordination: "",

      street: "",
      city: "",
      stateProvince: "",
      postalCode: "",
      country: "",

      website: "",
      facebook: "",
      linkedin: "",
      instagram: "",

      notes: "",
      avatar: "",
    };
  };

  // --------------------------------------------------
  // GET CURRENT USER
  // --------------------------------------------------

  const getMe = async (
    tokenOverride = null
  ) => {
    try {
      const data = await apiRequest(
        "/auth/me",
        {},
        tokenOverride
      );

      const normalizedUser =
        normalizeUser(data);

      setUser(normalizedUser);

      return normalizedUser;
    } catch {
      setUser(null);
      return null;
    }
  };

  // --------------------------------------------------
  // GET PROFILE
  // --------------------------------------------------

  const getProfile = async (
    tokenOverride = null
  ) => {
    const data = await apiRequest(
      "/profile",
      {},
      tokenOverride
    );

    setUser((currentUser) => {
      if (!currentUser) {
        return currentUser;
      }

      return {
        ...currentUser,

        email: data.email,

        role: data.role,
        backendRole: data.role,

        status: data.status,

        companyId:
          data.companyId,

        firstName:
          data.firstName || "",

        lastName:
          data.lastName || "",

        company:
          data.company || "",

        jobTitle:
          data.jobTitle || "",

        mobilePhone:
          data.mobilePhone || "",

        businessPhone:
          data.businessPhone || "",

        insuranceNumber:
          data.insuranceNumber || "",

        street:
          data.street || "",

        city:
          data.city || "",

        stateProvince:
          data.stateProvince || "",

        postalCode:
          data.postalCode || "",

        country:
          data.country || "",

        website:
          data.website || "",

        notes:
          data.notes || "",

        birthDate:
          data.birthDate
            ? data.birthDate.substring(0, 10)
            : "",

        avatar:
          data.avatar || "",
      };
    });

    return data;
  };

  // --------------------------------------------------
  // UPDATE PROFILE
  // --------------------------------------------------

  const updateProfile = async (
    profileData
  ) => {
    const data = await apiRequest(
      "/profile",
      {
        method: "PATCH",
        body: JSON.stringify(
          profileData
        ),
      }
    );

    setUser((currentUser) => {
      if (!currentUser) {
        return currentUser;
      }

      return {
        ...currentUser,

        email: data.email,

        role: data.role,
        backendRole: data.role,

        status: data.status,

        companyId:
          data.companyId,

        firstName:
          data.firstName || "",

        lastName:
          data.lastName || "",

        company:
          data.company || "",

        jobTitle:
          data.jobTitle || "",

        mobilePhone:
          data.mobilePhone || "",

        businessPhone:
          data.businessPhone || "",

        insuranceNumber:
          data.insuranceNumber || "",

        street:
          data.street || "",

        city:
          data.city || "",

        stateProvince:
          data.stateProvince || "",

        postalCode:
          data.postalCode || "",

        country:
          data.country || "",

        website:
          data.website || "",

        notes:
          data.notes || "",

        birthDate:
          data.birthDate
            ? data.birthDate.substring(0, 10)
            : "",

        avatar:
          data.avatar || "",
      };
    });

    return data;
  };

  // --------------------------------------------------
  // UPLOAD AVATAR
  // --------------------------------------------------

  const uploadAvatar = async (
    file
  ) => {
    const formData =
      new FormData();

    formData.append(
      "file",
      file
    );

    const data = await apiRequest(
      "/profile/avatar",
      {
        method: "POST",
        body: formData,
      }
    );

    setUser((currentUser) => {
      if (!currentUser) {
        return currentUser;
      }

      return {
        ...currentUser,
        avatar:
          data.avatar || "",
      };
    });

    return data;
  };

  // --------------------------------------------------
  // GET PROFILE AVATAR
  // --------------------------------------------------

  const getProfileAvatar = async (
    tokenOverride = null
  ) => {
    const token =
      tokenOverride ||
      accessToken;

    const response = await portfolioFetch(
      `${API_URL}/profile/avatar`,
      {
        credentials: "include",

        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      }
    );

    if (response.status === 404) {
      return null;
    }

    if (
      response.status === 401 &&
      !tokenOverride
    ) {
      const newAccessToken =
        await refreshSession();

      if (newAccessToken) {
        return getProfileAvatar(
          newAccessToken
        );
      }
    }

    if (!response.ok) {
      let message =
        "Failed to load avatar.";

      try {
        const data =
          await response.json();

        message =
          data?.message ||
          data?.error ||
          message;
      } catch {}

      throw new Error(
        Array.isArray(message)
          ? message.join(", ")
          : message
      );
    }

    const blob =
      await response.blob();

    return URL.createObjectURL(
      blob
    );
  };

  // --------------------------------------------------
  // RESTORE SESSION
  // --------------------------------------------------

  useEffect(() => {
    if (restoreStarted.current) {
      return;
    }

    restoreStarted.current =
      true;

    const restoreSession =
      async () => {
        try {
          const newAccessToken =
            await refreshSession();

          if (newAccessToken) {
            await getMe(
              newAccessToken
            );
          }
        } finally {
          setLoading(false);
        }
      };

    restoreSession();
  }, []);

  // --------------------------------------------------
  // SIGNUP
  // --------------------------------------------------

  const signup = async ({
    email,
    password,
  }) => {
    const data = await apiRequest(
      "/auth/register",
      {
        method: "POST",

        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    sessionStorage.setItem(
      "pendingVerificationEmail",
      email
    );

    return data;
  };

  // --------------------------------------------------
  // VERIFY EMAIL
  // --------------------------------------------------

  const verifyOtp = async (
    code
  ) => {
    const email =
      sessionStorage.getItem(
        "pendingVerificationEmail"
      );

    if (!email) {
      throw new Error(
        "Verification email was not found."
      );
    }

    const data = await apiRequest(
      "/auth/verify-email",
      {
        method: "POST",

        body: JSON.stringify({
          email,
          code,
        }),
      }
    );

    setOtpVerified(true);

    sessionStorage.removeItem(
      "pendingVerificationEmail"
    );

    return data;
  };

  // --------------------------------------------------
  // RESEND VERIFICATION
  // --------------------------------------------------

  const resendVerification =
    async () => {
      const email =
        sessionStorage.getItem(
          "pendingVerificationEmail"
        );

      if (!email) {
        throw new Error(
          "Verification email was not found."
        );
      }

      return await apiRequest(
        "/auth/resend-verification",
        {
          method: "POST",

          body: JSON.stringify({
            email,
          }),
        }
      );
    };

  // --------------------------------------------------
  // FORGOT PASSWORD
  // --------------------------------------------------

  const forgotPassword =
    async (email) => {
      return await apiRequest(
        "/auth/forgot-password",
        {
          method: "POST",

          body: JSON.stringify({
            email,
          }),
        }
      );
    };

  // --------------------------------------------------
  // RESET PASSWORD
  // --------------------------------------------------

  const resetPassword = async (
    token,
    newPassword
  ) => {
    const data = await apiRequest(
      "/auth/reset-password",
      {
        method: "POST",

        body: JSON.stringify({
          token,
          newPassword,
        }),
      }
    );

    setUser(null);
    setAccessToken(null);
    setOtpVerified(false);

    return data;
  };

  // --------------------------------------------------
  // LOGIN
  // --------------------------------------------------

  const login = async ({
    email,
    password,
  }) => {
    const data = await apiRequest(
      "/auth/login",
      {
        method: "POST",

        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const newAccessToken =
      data.accessToken;

    if (!newAccessToken) {
      throw new Error(
        "Login response did not contain an access token."
      );
    }

    setAccessToken(
      newAccessToken
    );

    const normalizedUser =
      normalizeUser(
        data.user
      );

    setUser(
      normalizedUser
    );

    setOtpVerified(true);

    return normalizedUser;
  };

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  const logout = async () => {
    try {
      await apiRequest(
        "/auth/logout",
        {
          method: "POST",
        }
      );
    } catch {}

    setUser(null);
    setAccessToken(null);
    setOtpVerified(false);

    sessionStorage.removeItem(
      "pendingVerificationEmail"
    );
  };

  // --------------------------------------------------
  // UPDATE USER
  // --------------------------------------------------

  const updateUser = (
    nextUser
  ) => {
    setUser(nextUser);
  };

  // --------------------------------------------------
  // CHANGE PASSWORD
  // --------------------------------------------------

  const changePassword = async (
    currentPassword,
    newPassword
  ) => {
    return true;
  };

  // ==================================================
  // DOCUMENT FOLDERS
  // ==================================================

  const getDocumentFolders =
    async () => {
      return await apiRequest(
        "/document-folders"
      );
    };

  const createDocumentFolder =
    async ({
      name,
      year,
      parentId = null,
    }) => {
      const body = {
        name,
        year,
      };

      if (parentId) {
        body.parentId =
          parentId;
      }

      return await apiRequest(
        "/document-folders",
        {
          method: "POST",
          body: JSON.stringify(
            body
          ),
        }
      );
    };

  const updateDocumentFolder =
    async (
      id,
      {
        name,
        year,
        parentId,
      } = {}
    ) => {
      const body = {};

      if (name !== undefined) {
        body.name = name;
      }

      if (year !== undefined) {
        body.year = year;
      }

      if (
        parentId !== undefined
      ) {
        body.parentId =
          parentId;
      }

      return await apiRequest(
        `/document-folders/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify(
            body
          ),
        }
      );
    };

  const deleteDocumentFolder =
    async (id) => {
      return await apiRequest(
        `/document-folders/${id}`,
        {
          method: "DELETE",
        }
      );
    };

  // ==================================================
  // DOCUMENTS
  // ==================================================

  const getDocuments = async ({
    folderId = null,
    page = 1,
    pageSize = 20,
  } = {}) => {
    const params =
      new URLSearchParams();

    if (folderId) {
      params.set(
        "folderId",
        folderId
      );
    }

    params.set(
      "page",
      String(page)
    );

    params.set(
      "pageSize",
      String(pageSize)
    );

    return await apiRequest(
      `/documents?${params.toString()}`
    );
  };

  const getDocument = async (
    id
  ) => {
    return await apiRequest(
      `/documents/${id}`
    );
  };

  const uploadDocument = async (
    file,
    folderId = null
  ) => {
    const formData =
      new FormData();

    if (folderId) {
      formData.append(
        "folderId",
        folderId
      );
    }

    formData.append(
      "file",
      file
    );

    return await apiRequest(
      "/documents",
      {
        method: "POST",
        body: formData,
      }
    );
  };

  const downloadDocument = async (
    id,
    hasRetried = false
  ) => {
    const token =
      accessToken;

    const response = await portfolioFetch(
      `${API_URL}/documents/${id}/download`,
      {
        method: "GET",
        credentials: "include",

        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
      }
    );

    if (
      response.status === 401 &&
      !hasRetried
    ) {
      const newAccessToken =
        await refreshSession();

      if (newAccessToken) {
        return downloadDocument(
          id,
          true
        );
      }
    }

    if (!response.ok) {
      let message =
        "Failed to download document.";

      try {
        const data =
          await response.json();

        message =
          data?.message ||
          data?.error ||
          message;
      } catch {}

      throw new Error(
        Array.isArray(message)
          ? message.join(", ")
          : message
      );
    }

    const blob =
      await response.blob();

    const contentDisposition =
      response.headers.get(
        "Content-Disposition"
      );

    let fileName =
      "document";

    const match =
      contentDisposition?.match(
        /filename="([^"]+)"/i
      );

    if (match?.[1]) {
      fileName =
        match[1];
    }

    return {
      blob,
      fileName,
    };
  };

  // ==================================================
  // CLIENT REQUESTS
  // ==================================================

  const createClientRequest = async (
    description,
    documentId = undefined
  ) => {
    const body = {
      description,
    };

    if (documentId !== undefined) {
      body.documentId =
        documentId;
    }

    return await apiRequest(
      "/client-requests",
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
  };

  const getClientRequests =
    async ({
      page = 1,
      pageSize = 20,
    } = {}) => {
      const params =
        new URLSearchParams();

      params.set(
        "page",
        String(page)
      );

      params.set(
        "pageSize",
        String(pageSize)
      );

      return await apiRequest(
        `/client-requests?${params.toString()}`
      );
    };

  const getClientRequest = async (
    id
  ) => {
    return await apiRequest(
      `/client-requests/${id}`
    );
  };

  // ==================================================
  // NOTIFICATIONS
  // ==================================================

  const getNotifications = async ({
    unreadOnly = false,
    page = 1,
    pageSize = 20,
  } = {}) => {
    const params =
      new URLSearchParams();

    params.set(
      "unreadOnly",
      String(unreadOnly)
    );

    params.set(
      "page",
      String(page)
    );

    params.set(
      "pageSize",
      String(pageSize)
    );

    return await apiRequest(
      `/notifications?${params.toString()}`
    );
  };

  const markNotificationRead =
    async (id) => {
      return await apiRequest(
        `/notifications/${id}/read`,
        {
          method: "POST",
        }
      );
    };

  // ==================================================
  // ADMIN USERS
  // ==================================================

  const getAdminUsers = async ({
    page = 1,
    pageSize = 20,
    role,
    status,
    companyId,
  } = {}) => {
    const params =
      new URLSearchParams();

    params.set(
      "page",
      String(page)
    );

    params.set(
      "pageSize",
      String(pageSize)
    );

    if (role) {
      params.set(
        "role",
        role
      );
    }

    if (status) {
      params.set(
        "status",
        status
      );
    }

    if (companyId) {
      params.set(
        "companyId",
        companyId
      );
    }

    return await apiRequest(
      `/admin/users?${params.toString()}`
    );
  };

  const getAdminUser = async (
    id
  ) => {
    return await apiRequest(
      `/admin/users/${id}`
    );
  };

  const updateAdminUserStatus =
    async (
      id,
      status
    ) => {
      return await apiRequest(
        `/admin/users/${id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({
            status,
          }),
        }
      );
    };

  const updateAdminUserCompany =
    async (
      id,
      companyId
    ) => {
      return await apiRequest(
        `/admin/users/${id}/company`,
        {
          method: "PATCH",
          body: JSON.stringify({
            companyId,
          }),
        }
      );
    };

  // ==================================================
  // ADMIN COMPANIES
  // ==================================================

  const getAdminCompanies =
    async ({
      page = 1,
      pageSize = 20,
    } = {}) => {
      const params =
        new URLSearchParams();

      params.set(
        "page",
        String(page)
      );

      params.set(
        "pageSize",
        String(pageSize)
      );

      return await apiRequest(
        `/admin/companies?${params.toString()}`
      );
    };

  const getAdminCompany = async (
    id
  ) => {
    return await apiRequest(
      `/admin/companies/${id}`
    );
  };

  const createAdminCompany =
    async (name) => {
      return await apiRequest(
        "/admin/companies",
        {
          method: "POST",
          body: JSON.stringify({
            name,
          }),
        }
      );
    };

    // ==================================================
// TAX CASES & TAX CHECKLIST
// ==================================================

const getTaxCases = async ({
  page = 1,
  pageSize = 20,
} = {}) => {
  const params = new URLSearchParams();

  params.set("page", String(page));
  params.set("pageSize", String(pageSize));

  return await apiRequest(
    `/tax-cases?${params.toString()}`
  );
};

const createTaxCase = async (taxYear) => {
  const year = Number(taxYear);

  if (!Number.isInteger(year)) {
    throw new Error("Please enter a valid tax year.");
  }

  return await apiRequest("/tax-cases", {
    method: "POST",
    body: JSON.stringify({
      taxYear: year,
    }),
  });
};

const getTaxCase = async (id) => {
  return await apiRequest(
    `/tax-cases/${encodeURIComponent(id)}`
  );
};

const getTaxChecklist = async (taxCaseId) => {
  return await apiRequest(
    `/tax-cases/${encodeURIComponent(taxCaseId)}/checklist`
  );
};

const getTaxChecklistCategory = async (
  taxCaseId,
  categoryId
) => {
  return await apiRequest(
    `/tax-cases/${encodeURIComponent(taxCaseId)}/checklist/${encodeURIComponent(categoryId)}`
  );
};

  // ==================================================
  // ADMIN AUDIT LOGS
  // ==================================================

  const getAdminAuditLogs =
    async ({
      page = 1,
      pageSize = 20,
      action,
      actorUserId,
      targetUserId,
      targetCompanyId,
    } = {}) => {
      const params =
        new URLSearchParams();

      params.set(
        "page",
        String(page)
      );

      params.set(
        "pageSize",
        String(pageSize)
      );

      if (action) {
        params.set(
          "action",
          action
        );
      }

      if (actorUserId) {
        params.set(
          "actorUserId",
          actorUserId
        );
      }

      if (targetUserId) {
        params.set(
          "targetUserId",
          targetUserId
        );
      }

      if (targetCompanyId) {
        params.set(
          "targetCompanyId",
          targetCompanyId
        );
      }

      return await apiRequest(
        `/admin/audit-logs?${params.toString()}`
      );
    };

  // ==================================================
  // PROVIDER
  // ==================================================

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        otpVerified,

        login,
        signup,
        logout,

        verifyOtp,
        resendVerification,

        forgotPassword,
        resetPassword,

        getMe,
        refreshSession,

        getProfile,
        updateProfile,

        uploadAvatar,
        getProfileAvatar,

        updateUser,
        changePassword,

        getDocumentFolders,
        createDocumentFolder,
        updateDocumentFolder,
        deleteDocumentFolder,

        getDocuments,
        getDocument,
        uploadDocument,
        downloadDocument,

        createClientRequest,
        getClientRequests,
        getClientRequest,

        getNotifications,
        markNotificationRead,

        getAdminUsers,
        getAdminUser,
        updateAdminUserStatus,
        updateAdminUserCompany,

        getAdminCompanies,
        getAdminCompany,
        createAdminCompany,

        getAdminAuditLogs,

        getTaxCases,
createTaxCase,
getTaxCase,
getTaxChecklist,
getTaxChecklistCategory,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () =>
  useContext(AuthContext);