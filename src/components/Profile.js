
const portfolioFetch = async (..._args) => { throw new Error('Network disabled in this source snapshot.'); };
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  useAuth,
} from "../context/AuthContext";

import {
  useClientTheme,
} from "../context/ClientThemeContext";

const avatarImg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

import {
  Upload,
  Save,
  Pencil,
  Mail,
  Globe,
  Phone,
  MapPin,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  ShieldCheck,
  UserRound,
  Map,
  FileText,
  CheckCircle2,
  Camera,
  ArrowUpRight,
  Loader2,
} from "lucide-react";

// --------------------------------------------------
// SWISS LOCATION DATA
// --------------------------------------------------

const SWISS_LOCATION_DATA = {
  Zürich: {
    cities: {
      Zürich: [
        "8001",
        "8002",
        "8003",
        "8004",
        "8005",
        "8006",
        "8008",
        "8032",
        "8045",
        "8050",
      ],
      Winterthur: [
        "8400",
        "8404",
        "8405",
        "8406",
        "8408",
      ],
      Uster: ["8610"],
      Dübendorf: ["8600"],
      Dietikon: ["8953"],
    },
  },

  Bern: {
    cities: {
      Bern: [
        "3000",
        "3004",
        "3011",
        "3012",
        "3013",
        "3014",
        "3018",
      ],
      Biel: [
        "2502",
        "2503",
        "2504",
      ],
      Thun: ["3600"],
      Köniz: ["3098"],
    },
  },

  Aargau: {
    cities: {
      Baden: ["5400"],
      Aarau: ["5000"],
      Wettingen: ["5430"],
      Oftringen: ["4665"],
    },
  },

  Luzern: {
    cities: {
      Luzern: [
        "6003",
        "6004",
        "6005",
        "6006",
      ],
      Emmen: ["6020"],
      Kriens: ["6010"],
    },
  },

  StGallen: {
    cities: {
      "St. Gallen": [
        "9000",
        "9010",
        "9011",
        "9012",
        "9014",
        "9015",
        "9016",
      ],
      Rapperswil: ["8640"],
      Wil: ["9500"],
    },
  },
};

// --------------------------------------------------
// FIELD
// --------------------------------------------------

const Field = ({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
  editable = false,
  isDark = false,
}) => {
  if (!editable) {
    return (
      <div>
        <div
          className={`mb-2 text-[10px] font-bold uppercase tracking-[0.14em] ${
            isDark
              ? "text-zinc-600"
              : "text-zinc-400"
          }`}
        >
          {label}
        </div>

        <div
          className={`min-h-[46px] px-4 py-3 text-sm ${
            isDark
              ? "bg-white/[0.035] text-zinc-200"
              : "bg-zinc-50 text-zinc-800"
          }`}
        >
          {value || (
            <span
              className={
                isDark
                  ? "text-zinc-600"
                  : "text-zinc-400"
              }
            >
              —
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`mb-2 text-[10px] font-bold uppercase tracking-[0.14em] ${
          isDark
            ? "text-zinc-500"
            : "text-zinc-500"
        }`}
      >
        {label}
      </div>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`h-[46px] w-full rounded-xl px-4 text-sm outline-none transition-all duration-200 ${
          isDark
            ? "bg-white/[0.045] text-white placeholder:text-zinc-600 ring-1 ring-white/[0.07] focus:bg-white/[0.07] focus:ring-white/20"
            : "bg-zinc-50 text-zinc-900 placeholder:text-zinc-400 ring-1 ring-zinc-200 focus:bg-white focus:ring-zinc-400"
        }`}
      />
    </div>
  );
};

// --------------------------------------------------
// SELECT FIELD
// --------------------------------------------------

const SelectField = ({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select",
  editable = false,
  disabled = false,
  isDark = false,
}) => {
  if (!editable) {
    return (
      <div>
        <div
          className={`mb-2 text-[10px] font-bold uppercase tracking-[0.14em] ${
            isDark
              ? "text-zinc-600"
              : "text-zinc-400"
          }`}
        >
          {label}
        </div>

        <div
          className={`flex min-h-[46px] items-center px-4 py-3 text-sm ${
            isDark
              ? "bg-white/[0.035] text-zinc-200"
              : "bg-zinc-50 text-zinc-800"
          }`}
        >
          {value || (
            <span
              className={
                isDark
                  ? "text-zinc-600"
                  : "text-zinc-400"
              }
            >
              —
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`mb-2 text-[10px] font-bold uppercase tracking-[0.14em] ${
          isDark
            ? "text-zinc-500"
            : "text-zinc-500"
        }`}
      >
        {label}
      </div>

      <select
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`h-[46px] w-full rounded-xl px-4 text-sm outline-none transition-all duration-200 ${
          isDark
            ? "bg-white/[0.045] text-white ring-1 ring-white/[0.07] focus:bg-white/[0.07] focus:ring-white/20 disabled:cursor-not-allowed disabled:opacity-40"
            : "bg-zinc-50 text-zinc-900 ring-1 ring-zinc-200 focus:bg-white focus:ring-zinc-400 disabled:cursor-not-allowed disabled:opacity-40"
        }`}
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

// --------------------------------------------------
// ICON FIELD
// --------------------------------------------------

const IconField = ({
  icon: Icon,
  label,
  value,
  onChange,
  placeholder,
  editable,
  type = "text",
  isDark,
}) => {
  if (!editable) {
    return (
      <div>
        <div
          className={`mb-2 text-[10px] font-bold uppercase tracking-[0.14em] ${
            isDark
              ? "text-zinc-600"
              : "text-zinc-400"
          }`}
        >
          {label}
        </div>

        <div
          className={`flex min-h-[46px] items-center gap-3 px-4 py-3 ${
            isDark
              ? "bg-white/[0.035]"
              : "bg-zinc-50"
          }`}
        >
          <Icon
            className={`h-4 w-4 shrink-0 ${
              isDark
                ? "text-zinc-500"
                : "text-zinc-400"
            }`}
          />

          <span
            className={`truncate text-sm ${
              value
                ? isDark
                  ? "text-zinc-200"
                  : "text-zinc-800"
                : isDark
                ? "text-zinc-600"
                : "text-zinc-400"
            }`}
          >
            {value || "—"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`mb-2 text-[10px] font-bold uppercase tracking-[0.14em] ${
          isDark
            ? "text-zinc-500"
            : "text-zinc-500"
        }`}
      >
        {label}
      </div>

      <div
        className={`flex h-[46px] items-center gap-3 rounded-xl px-4 transition-all duration-200 ${
          isDark
            ? "bg-white/[0.045] ring-1 ring-white/[0.07] focus-within:bg-white/[0.07] focus-within:ring-white/20"
            : "bg-zinc-50 ring-1 ring-zinc-200 focus-within:bg-white focus-within:ring-zinc-400"
        }`}
      >
        <Icon
          className={`h-4 w-4 shrink-0 ${
            isDark
              ? "text-zinc-500"
              : "text-zinc-400"
          }`}
        />

        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`min-w-0 flex-1 bg-transparent text-sm outline-none ${
            isDark
              ? "text-white placeholder:text-zinc-600"
              : "text-zinc-900 placeholder:text-zinc-400"
          }`}
        />
      </div>
    </div>
  );
};

// --------------------------------------------------
// SECTION HEADER
// --------------------------------------------------

const SectionHeader = ({
  icon: Icon,
  eyebrow,
  title,
  description,
  isDark,
}) => (
  <div className="flex items-start gap-4">
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
        isDark
          ? "bg-white/[0.06] text-zinc-300"
          : "bg-zinc-100 text-zinc-700"
      }`}
    >
      <Icon className="h-[18px] w-[18px]" />
    </div>

    <div>
      <div
        className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
          isDark
            ? "text-zinc-600"
            : "text-zinc-400"
        }`}
      >
        {eyebrow}
      </div>

      <h2
        className={`mt-1 text-xl font-bold tracking-[-0.02em] ${
          isDark
            ? "text-white"
            : "text-zinc-900"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mt-1 text-sm leading-6 ${
          isDark
            ? "text-zinc-500"
            : "text-zinc-500"
        }`}
      >
        {description}
      </p>
    </div>
  </div>
);

// --------------------------------------------------
// PROFILE
// --------------------------------------------------

const Profile = () => {
  const {
    user,
    getProfile,
    updateProfile,
    uploadAvatar,
  } = useAuth();

  const { theme } =
    useClientTheme();

  const isDark =
    theme === "dark";

  const fileInputRef =
    useRef(null);

  const [
    editing,
    setEditing,
  ] = useState(false);

  const [
    loadingProfile,
    setLoadingProfile,
  ] = useState(true);

  const [
    saving,
    setSaving,
  ] = useState(false);

  const [
    uploadingAvatar,
    setUploadingAvatar,
  ] = useState(false);

  const [
    avatar,
    setAvatar,
  ] = useState(avatarImg);

  const [
    firstName,
    setFirstName,
  ] = useState("");

  const [
    lastName,
    setLastName,
  ] = useState("");

  const [
    company,
    setCompany,
  ] = useState("");

  const [
    jobTitle,
    setJobTitle,
  ] = useState("");

  const [
    mobilePhone,
    setMobilePhone,
  ] = useState("");

  const [
    businessPhone,
    setBusinessPhone,
  ] = useState("");

  const [
    birthDate,
    setBirthDate,
  ] = useState("");

  const [
    insuranceNumber,
    setInsuranceNumber,
  ] = useState("");

  const [
    street,
    setStreet,
  ] = useState("");

  const [
    stateProvince,
    setStateProvince,
  ] = useState("");

  const [
    city,
    setCity,
  ] = useState("");

  const [
    postalCode,
    setPostalCode,
  ] = useState("");

  const [
    country,
    setCountry,
  ] = useState("Switzerland");

  const [
    email,
    setEmail,
  ] = useState("");

  const [
    website,
    setWebsite,
  ] = useState("");

  const [
    notes,
    setNotes,
  ] = useState("");

  // --------------------------------------------------
  // LOAD PROFILE
  // --------------------------------------------------

  useEffect(() => {
    const loadProfile =
      async () => {
        try {
          setLoadingProfile(
            true
          );

          const data =
            await getProfile();

          setFirstName(
            data.firstName ||
              ""
          );

          setLastName(
            data.lastName ||
              ""
          );

          setCompany(
            data.company ||
              ""
          );

          setJobTitle(
            data.jobTitle ||
              ""
          );

          setMobilePhone(
            data.mobilePhone ||
              ""
          );

          setBusinessPhone(
            data.businessPhone ||
              ""
          );

          setBirthDate(
            data.birthDate
              ? data.birthDate.substring(
                  0,
                  10
                )
              : ""
          );

          setInsuranceNumber(
            data.insuranceNumber ||
              ""
          );

          setStreet(
            data.street || ""
          );

          setStateProvince(
            data.stateProvince ||
              ""
          );

          setCity(
            data.city || ""
          );

          setPostalCode(
            data.postalCode ||
              ""
          );

          setCountry(
            data.country || ""
          );

          setEmail(
            data.email || ""
          );

          setWebsite(
            data.website || ""
          );

          setNotes(
            data.notes || ""
          );
        } catch (error) {
          console.error(
            "PROFILE LOAD ERROR:",
            error
          );
        } finally {
          setLoadingProfile(
            false
          );
        }
      };

    if (user) {
      loadProfile();
    }
  }, [user?.id]);

  // --------------------------------------------------
  // LOAD AVATAR
  // --------------------------------------------------

  useEffect(() => {
    let objectUrl = null;

    const loadAvatar =
      async () => {
        if (!user) {
          return;
        }

        try {
          const token =
            user.accessToken;

          if (!token) {
            return;
          }

          const response =
            await portfolioFetch(
              "https://example.invalid",
              {
                credentials:
                  "include",
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

          if (!response.ok) {
            return;
          }

          const blob =
            await response.blob();

          objectUrl =
            URL.createObjectURL(
              blob
            );

          setAvatar(
            objectUrl
          );
        } catch (error) {
          console.error(
            "Failed to load avatar:",
            error
          );
        }
      };

    loadAvatar();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(
          objectUrl
        );
      }
    };
  }, [user]);

  // --------------------------------------------------
  // DERIVED DATA
  // --------------------------------------------------

  const displayName =
    useMemo(() => {
      const full =
        `${firstName} ${lastName}`.trim();

      return (
        full ||
        user?.name ||
        "Client Profile"
      );
    }, [
      firstName,
      lastName,
      user,
    ]);

  const initials =
    useMemo(() => {
      const parts =
        displayName
          .split(" ")
          .filter(Boolean);

      if (!parts.length) {
        return "CP";
      }

      return parts
        .slice(0, 2)
        .map((part) =>
          part.charAt(0)
        )
        .join("")
        .toUpperCase();
    }, [displayName]);

  const cantonOptions =
    useMemo(
      () =>
        Object.keys(
          SWISS_LOCATION_DATA
        ),
      []
    );

  const cityOptions =
    useMemo(() => {
      if (
        !stateProvince ||
        !SWISS_LOCATION_DATA[
          stateProvince
        ]
      ) {
        return [];
      }

      return Object.keys(
        SWISS_LOCATION_DATA[
          stateProvince
        ].cities
      );
    }, [stateProvince]);

  const postalCodeOptions =
    useMemo(() => {
      if (
        !stateProvince ||
        !city
      ) {
        return [];
      }

      return (
        SWISS_LOCATION_DATA[
          stateProvince
        ]?.cities?.[city] ||
        []
      );
    }, [
      stateProvince,
      city,
    ]);

  const handleCantonChange =
    (e) => {
      const nextCanton =
        e.target.value;

      setStateProvince(
        nextCanton
      );

      setCity("");
      setPostalCode("");
    };

  const handleCityChange =
    (e) => {
      const nextCity =
        e.target.value;

      setCity(nextCity);
      setPostalCode("");
    };

  const handlePostalChange =
    (e) => {
      setPostalCode(
        e.target.value
      );
    };

  // --------------------------------------------------
  // AVATAR UPLOAD
  // --------------------------------------------------

  const handleImageUpload =
    async (e) => {
      const file =
        e.target.files?.[0];

      if (!file) {
        return;
      }

      if (
        ![
          "image/png",
          "image/jpeg",
        ].includes(file.type)
      ) {
        alert(
          "Please select a PNG or JPEG image."
        );

        return;
      }

      if (
        file.size >
        2 * 1024 * 1024
      ) {
        alert(
          "Image must be smaller than 2 MB."
        );

        return;
      }

      try {
        setUploadingAvatar(
          true
        );

        const preview =
          URL.createObjectURL(
            file
          );

        setAvatar(preview);

        const data =
          await uploadAvatar(
            file
          );

        if (data?.avatar) {
          setAvatar(
            data.avatar
          );
        }
      } catch (error) {
        console.error(
          "Avatar upload failed:",
          error
        );

        alert(
          error.message ||
            "Failed to upload image."
        );

        setAvatar(
          avatarImg
        );
      } finally {
        setUploadingAvatar(
          false
        );

        if (
          fileInputRef.current
        ) {
          fileInputRef.current.value =
            "";
        }
      }
    };

  // --------------------------------------------------
  // SAVE PROFILE
  // --------------------------------------------------

  const handleSave =
    async () => {
      try {
        setSaving(true);

        const profileData = {
          firstName:
            firstName || null,

          lastName:
            lastName || null,

          company:
            company || null,

          jobTitle:
            jobTitle || null,

          mobilePhone:
            mobilePhone || null,

          businessPhone:
            businessPhone || null,

          insuranceNumber:
            insuranceNumber ||
            null,

          street:
            street || null,

          city:
            city || null,

          stateProvince:
            stateProvince ||
            null,

          postalCode:
            postalCode || null,

          country:
            country || null,

          website:
            website || null,

          notes:
            notes || null,

          birthDate:
            birthDate || null,
        };

        const data =
          await updateProfile(
            profileData
          );

        if (data) {
          setEmail(
            data.email || ""
          );

          setFirstName(
            data.firstName ||
              ""
          );

          setLastName(
            data.lastName ||
              ""
          );

          setCompany(
            data.company ||
              ""
          );

          setJobTitle(
            data.jobTitle ||
              ""
          );

          setMobilePhone(
            data.mobilePhone ||
              ""
          );

          setBusinessPhone(
            data.businessPhone ||
              ""
          );

          setInsuranceNumber(
            data.insuranceNumber ||
              ""
          );

          setStreet(
            data.street || ""
          );

          setCity(
            data.city || ""
          );

          setStateProvince(
            data.stateProvince ||
              ""
          );

          setPostalCode(
            data.postalCode ||
              ""
          );

          setCountry(
            data.country || ""
          );

          setWebsite(
            data.website || ""
          );

          setNotes(
            data.notes || ""
          );

          setBirthDate(
            data.birthDate
              ? data.birthDate.substring(
                  0,
                  10
                )
              : ""
          );

          if (data.avatar) {
            setAvatar(
              data.avatar
            );
          }
        }

        setEditing(false);
      } catch (error) {
        console.error(
          "Profile update failed:",
          error
        );

        alert(
          error.message ||
            "Failed to save profile."
        );
      } finally {
        setSaving(false);
      }
    };

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loadingProfile) {
    return (
      <div
        className={`min-h-[calc(100vh-76px)] w-full px-5 py-8 md:px-8 ${
          isDark
            ? "bg-[#0c0e12]"
            : "bg-[#f6f7f9]"
        }`}
      >
        <div className="mx-auto max-w-[1500px]">
          <div className="animate-pulse">
            <div className="flex items-center justify-between">
              <div>
                <div
                  className={`h-3 w-24 rounded ${
                    isDark
                      ? "bg-white/[0.06]"
                      : "bg-zinc-200"
                  }`}
                />

                <div
                  className={`mt-4 h-10 w-64 rounded-xl ${
                    isDark
                      ? "bg-white/[0.06]"
                      : "bg-zinc-200"
                  }`}
                />

                <div
                  className={`mt-3 h-4 w-96 max-w-full rounded ${
                    isDark
                      ? "bg-white/[0.04]"
                      : "bg-zinc-200"
                  }`}
                />
              </div>

              <div
                className={`h-11 w-36 rounded-xl ${
                  isDark
                    ? "bg-white/[0.06]"
                    : "bg-zinc-200"
                }`}
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
              <div
                className={`h-[520px] rounded-[28px] ${
                  isDark
                    ? "bg-white/[0.035]"
                    : "bg-white"
                }`}
              />

              <div
                className={`h-[700px] rounded-[28px] ${
                  isDark
                    ? "bg-white/[0.035]"
                    : "bg-white"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div
      className={`min-h-[calc(100vh-76px)] w-full px-5 py-8 md:px-8 lg:py-10 ${
        isDark
          ? "bg-[#0c0e12]"
          : "bg-[#f6f7f9]"
      }`}
    >
      <div className="mx-auto max-w-[1500px]">
        {/* --------------------------------------------------
            HERO
        -------------------------------------------------- */}
        <section
          className={`relative overflow-hidden rounded-[30px] px-6 py-7 md:px-9 md:py-9 ${
            isDark
              ? "bg-[#14171d]"
              : "bg-white"
          }`}
        >
          <div
            className={`absolute -right-24 -top-32 h-80 w-80 rounded-full blur-3xl ${
              isDark
                ? "bg-white/[0.035]"
                : "bg-red-500/[0.045]"
            }`}
          />

          <div
            className={`absolute -bottom-40 left-1/3 h-72 w-72 rounded-full blur-3xl ${
              isDark
                ? "bg-red-500/[0.025]"
                : "bg-zinc-300/30"
            }`}
          />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] ${
                  isDark
                    ? "bg-white/[0.06] text-zinc-400"
                    : "bg-zinc-100 text-zinc-500"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isDark
                      ? "bg-emerald-400"
                      : "bg-emerald-500"
                  }`}
                />

                Account
              </div>

              <h1
                className={`mt-5 text-4xl font-bold tracking-[-0.045em] md:text-5xl ${
                  isDark
                    ? "text-white"
                    : "text-zinc-950"
                }`}
              >
                Your profile
              </h1>

              <p
                className={`mt-3 max-w-2xl text-sm leading-7 md:text-base ${
                  isDark
                    ? "text-zinc-500"
                    : "text-zinc-500"
                }`}
              >
                Keep your personal,
                business and contact
                information up to date.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {editing && (
                <button
                  type="button"
                  onClick={() =>
                    setEditing(false)
                  }
                  disabled={saving}
                  className={`hidden h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold transition md:flex ${
                    isDark
                      ? "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                      : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  Cancel
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  editing
                    ? handleSave()
                    : setEditing(true)
                }
                disabled={saving}
                className={`group inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${
                  editing
                    ? isDark
                      ? "bg-white text-zinc-900 hover:bg-zinc-200"
                      : "bg-zinc-950 text-white hover:bg-zinc-800"
                    : isDark
                    ? "bg-white/[0.08] text-white hover:bg-white/[0.13]"
                    : "bg-zinc-950 text-white hover:bg-zinc-800"
                }`}
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : editing ? (
                  <Save className="h-4 w-4 transition-transform group-hover:scale-110" />
                ) : (
                  <Pencil className="h-4 w-4 transition-transform group-hover:-rotate-6" />
                )}

                {saving
                  ? "Saving..."
                  : editing
                  ? "Save changes"
                  : "Edit profile"}
              </button>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------
            MAIN GRID
        -------------------------------------------------- */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
          {/* --------------------------------------------------
              PROFILE IDENTITY CARD
          -------------------------------------------------- */}
          <aside
            className={`overflow-hidden rounded-[28px] ${
              isDark
                ? "bg-[#14171d]"
                : "bg-white"
            }`}
          >
            <div
              className={`relative h-32 overflow-hidden ${
                isDark
                  ? "bg-gradient-to-br from-white/[0.07] via-white/[0.025] to-transparent"
                  : "bg-gradient-to-br from-zinc-100 via-white to-zinc-50"
              }`}
            >
              <div
                className={`absolute -right-10 -top-16 h-48 w-48 rounded-full border-[22px] ${
                  isDark
                    ? "border-white/[0.025]"
                    : "border-zinc-200/60"
                }`}
              />

              <div
                className={`absolute -bottom-16 -left-10 h-40 w-40 rounded-full ${
                  isDark
                    ? "bg-red-500/[0.025]"
                    : "bg-red-500/[0.025]"
                } blur-2xl`}
              />
            </div>

            <div className="relative px-6 pb-7">
              {/* AVATAR */}
              <div className="-mt-16 flex items-end justify-between">
                <div
                  className={`relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-[30px] ${
                    isDark
                      ? "bg-[#1b1f27] ring-8 ring-[#14171d]"
                      : "bg-zinc-100 ring-8 ring-white"
                  }`}
                >
                  {avatar ? (
                    <img
                      src={avatar}
                      onError={(e) => {
                        e.currentTarget.src =
                          avatarImg;
                      }}
                      alt="avatar"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span
                      className={`text-3xl font-bold ${
                        isDark
                          ? "text-zinc-300"
                          : "text-zinc-600"
                      }`}
                    >
                      {initials}
                    </span>
                  )}

                  {uploadingAvatar && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                      <Loader2 className="h-6 w-6 animate-spin text-white" />
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={
                      uploadingAvatar
                    }
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                    className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-xl bg-black/65 text-white backdrop-blur-md transition hover:bg-black/80 disabled:opacity-50"
                    title="Change profile image"
                  >
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <h2
                  className={`truncate text-2xl font-bold tracking-[-0.03em] ${
                    isDark
                      ? "text-white"
                      : "text-zinc-950"
                  }`}
                >
                  {displayName}
                </h2>

                <div
                  className={`mt-1 truncate text-sm ${
                    isDark
                      ? "text-zinc-500"
                      : "text-zinc-500"
                  }`}
                >
                  {email ||
                    "No email address"}
                </div>

                {jobTitle && (
                  <div
                    className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                      isDark
                        ? "bg-white/[0.06] text-zinc-300"
                        : "bg-zinc-100 text-zinc-600"
                    }`}
                  >
                    <BriefcaseBusiness className="h-3.5 w-3.5" />
                    {jobTitle}
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={
                  handleImageUpload
                }
              />

              <button
                type="button"
                disabled={
                  uploadingAvatar
                }
                onClick={() =>
                  fileInputRef.current?.click()
                }
                className={`mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${
                  isDark
                    ? "bg-white/[0.06] text-zinc-200 hover:bg-white/[0.1]"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                <Upload className="h-4 w-4" />

                {uploadingAvatar
                  ? "Uploading..."
                  : "Change photo"}
              </button>

              {/* ACCOUNT INFO */}
              <div
                className={`mt-7 pt-6 ${
                  isDark
                    ? "border-t border-white/[0.06]"
                    : "border-t border-zinc-100"
                }`}
              >
                <div
                  className={`mb-4 text-[10px] font-bold uppercase tracking-[0.15em] ${
                    isDark
                      ? "text-zinc-600"
                      : "text-zinc-400"
                  }`}
                >
                  Account information
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-white/[0.04]"
                          : "bg-zinc-50"
                      }`}
                    >
                      <Mail
                        className={`h-4 w-4 ${
                          isDark
                            ? "text-zinc-500"
                            : "text-zinc-400"
                        }`}
                      />
                    </div>

                    <div className="min-w-0">
                      <div
                        className={`text-[10px] uppercase tracking-wider ${
                          isDark
                            ? "text-zinc-600"
                            : "text-zinc-400"
                        }`}
                      >
                        Email
                      </div>

                      <div
                        className={`mt-0.5 truncate text-xs font-medium ${
                          isDark
                            ? "text-zinc-300"
                            : "text-zinc-700"
                        }`}
                      >
                        {email ||
                          "Not provided"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-white/[0.04]"
                          : "bg-zinc-50"
                      }`}
                    >
                      <ShieldCheck
                        className={`h-4 w-4 ${
                          isDark
                            ? "text-emerald-400"
                            : "text-emerald-500"
                        }`}
                      />
                    </div>

                    <div>
                      <div
                        className={`text-[10px] uppercase tracking-wider ${
                          isDark
                            ? "text-zinc-600"
                            : "text-zinc-400"
                        }`}
                      >
                        Account status
                      </div>

                      <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Active
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LOCATION MINI */}
              <div
                className={`mt-6 rounded-2xl p-4 ${
                  isDark
                    ? "bg-white/[0.035]"
                    : "bg-zinc-50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    className={`mt-0.5 h-4 w-4 ${
                      isDark
                        ? "text-zinc-500"
                        : "text-zinc-400"
                    }`}
                  />

                  <div className="min-w-0">
                    <div
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isDark
                          ? "text-zinc-600"
                          : "text-zinc-400"
                      }`}
                    >
                      Location
                    </div>

                    <div
                      className={`mt-1 text-xs font-medium ${
                        isDark
                          ? "text-zinc-300"
                          : "text-zinc-700"
                      }`}
                    >
                      {[
                        postalCode,
                        city,
                        stateProvince,
                      ]
                        .filter(Boolean)
                        .join(" ") ||
                        "No location set"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* --------------------------------------------------
              DETAILS
          -------------------------------------------------- */}
          <main
            className={`overflow-hidden rounded-[28px] ${
              isDark
                ? "bg-[#14171d]"
                : "bg-white"
            }`}
          >
            {/* PERSONAL */}
            <section className="p-6 md:p-8">
              <SectionHeader
                icon={UserRound}
                eyebrow="Personal details"
                title="Personal & business"
                description="Your primary identity and professional information."
                isDark={isDark}
              />

              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field
                  label="First name"
                  value={firstName}
                  onChange={(e) =>
                    setFirstName(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />

                <Field
                  label="Last name"
                  value={lastName}
                  onChange={(e) =>
                    setLastName(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />

                <Field
                  label="Company"
                  value={company}
                  onChange={(e) =>
                    setCompany(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />

                <Field
                  label="Job title"
                  value={jobTitle}
                  onChange={(e) =>
                    setJobTitle(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />

                <Field
                  label="Birth date"
                  type="date"
                  value={birthDate}
                  onChange={(e) =>
                    setBirthDate(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />

                <Field
                  label="Insurance number"
                  value={
                    insuranceNumber
                  }
                  onChange={(e) =>
                    setInsuranceNumber(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />
              </div>
            </section>

            {/* CONTACT */}
            <section
              className={`px-6 py-7 md:px-8 ${
                isDark
                  ? "bg-white/[0.018]"
                  : "bg-zinc-50/70"
              }`}
            >
              <SectionHeader
                icon={Phone}
                eyebrow="Communication"
                title="Contact information"
                description="Phone numbers and online contact details."
                isDark={isDark}
              />

              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                <IconField
                  icon={Phone}
                  label="Mobile phone"
                  value={mobilePhone}
                  onChange={(e) =>
                    setMobilePhone(
                      e.target.value
                    )
                  }
                  placeholder="Enter mobile phone"
                  editable={editing}
                  isDark={isDark}
                />

                <IconField
                  icon={Phone}
                  label="Business phone"
                  value={businessPhone}
                  onChange={(e) =>
                    setBusinessPhone(
                      e.target.value
                    )
                  }
                  placeholder="Enter business phone"
                  editable={editing}
                  isDark={isDark}
                />

                <IconField
                  icon={Mail}
                  label="Email"
                  value={email}
                  editable={false}
                  type="email"
                  isDark={isDark}
                />

                <IconField
                  icon={Globe}
                  label="Website"
                  value={website}
                  onChange={(e) =>
                    setWebsite(
                      e.target.value
                    )
                  }
                  placeholder="Enter website"
                  editable={editing}
                  isDark={isDark}
                />
              </div>
            </section>

            {/* ADDRESS */}
            <section className="p-6 md:p-8">
              <SectionHeader
                icon={Map}
                eyebrow="Address"
                title="Address details"
                description="Your Swiss address information with linked location selectors."
                isDark={isDark}
              />

              <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field
                  label="Street"
                  value={street}
                  onChange={(e) =>
                    setStreet(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />

                <SelectField
                  label="Canton"
                  value={
                    stateProvince
                  }
                  onChange={
                    handleCantonChange
                  }
                  options={
                    cantonOptions
                  }
                  placeholder="Select canton"
                  editable={editing}
                  isDark={isDark}
                />

                <SelectField
                  label="City"
                  value={city}
                  onChange={
                    handleCityChange
                  }
                  options={
                    cityOptions
                  }
                  placeholder={
                    stateProvince
                      ? "Select city"
                      : "Select canton first"
                  }
                  editable={editing}
                  disabled={
                    !stateProvince
                  }
                  isDark={isDark}
                />

                <SelectField
                  label="Postal code"
                  value={
                    postalCode
                  }
                  onChange={
                    handlePostalChange
                  }
                  options={
                    postalCodeOptions
                  }
                  placeholder={
                    city
                      ? "Select postal code"
                      : "Select city first"
                  }
                  editable={editing}
                  disabled={!city}
                  isDark={isDark}
                />

                <Field
                  label="Country / Region"
                  value={country}
                  onChange={(e) =>
                    setCountry(
                      e.target.value
                    )
                  }
                  editable={editing}
                  isDark={isDark}
                />
              </div>

              <div
                className={`mt-6 flex items-start gap-3 rounded-2xl p-4 ${
                  isDark
                    ? "bg-white/[0.035]"
                    : "bg-zinc-50"
                }`}
              >
                <MapPin
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isDark
                      ? "text-zinc-500"
                      : "text-zinc-400"
                  }`}
                />

                <div
                  className={`text-xs leading-5 ${
                    isDark
                      ? "text-zinc-500"
                      : "text-zinc-500"
                  }`}
                >
                  Canton, city and postal
                  code are linked. Changing
                  the canton resets the city
                  and postal code, while
                  changing the city resets
                  the postal code.
                </div>
              </div>
            </section>

            {/* NOTES */}
            <section
              className={`px-6 py-7 md:px-8 ${
                isDark
                  ? "bg-white/[0.018]"
                  : "bg-zinc-50/70"
              }`}
            >
              <SectionHeader
                icon={FileText}
                eyebrow="Additional information"
                title="Notes"
                description="Optional information associated with your profile."
                isDark={isDark}
              />

              <div className="mt-7">
                {editing ? (
                  <textarea
                    value={notes}
                    onChange={(e) =>
                      setNotes(
                        e.target.value
                      )
                    }
                    rows={7}
                    placeholder="Write notes here..."
                    className={`w-full resize-none rounded-2xl px-4 py-4 text-sm outline-none transition-all duration-200 ${
                      isDark
                        ? "bg-white/[0.045] text-white placeholder:text-zinc-600 ring-1 ring-white/[0.07] focus:bg-white/[0.07] focus:ring-white/20"
                        : "bg-white text-zinc-900 placeholder:text-zinc-400 ring-1 ring-zinc-200 focus:ring-zinc-400"
                    }`}
                  />
                ) : (
                  <div
                    className={`min-h-[150px] rounded-2xl p-5 text-sm leading-7 ${
                      isDark
                        ? "bg-white/[0.035] text-zinc-400"
                        : "bg-white text-zinc-600 ring-1 ring-zinc-100"
                    }`}
                  >
                    {notes || (
                      <span
                        className={
                          isDark
                            ? "text-zinc-600"
                            : "text-zinc-400"
                        }
                      >
                        No notes have been
                        added.
                      </span>
                    )}
                  </div>
                )}
              </div>
            </section>

            {/* PROFILE SUMMARY */}
            <section className="p-6 md:p-8">
              <SectionHeader
                icon={CheckCircle2}
                eyebrow="Overview"
                title="Profile snapshot"
                description="A quick view of the information currently saved."
                isDark={isDark}
              />

              <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* IDENTITY */}
                <div
                  className={`group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-white/[0.035] hover:bg-white/[0.05]"
                      : "bg-zinc-50 hover:bg-zinc-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-white/[0.06]"
                          : "bg-white"
                      }`}
                    >
                      <UserRound className="h-4 w-4" />
                    </div>

                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        isDark
                          ? "text-zinc-700"
                          : "text-zinc-400"
                      }`}
                    />
                  </div>

                  <div
                    className={`mt-5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      isDark
                        ? "text-zinc-600"
                        : "text-zinc-400"
                    }`}
                  >
                    Identity
                  </div>

                  <div
                    className={`mt-2 truncate text-sm font-bold ${
                      isDark
                        ? "text-white"
                        : "text-zinc-900"
                    }`}
                  >
                    {displayName ||
                      "—"}
                  </div>

                  <div
                    className={`mt-1 truncate text-xs ${
                      isDark
                        ? "text-zinc-500"
                        : "text-zinc-500"
                    }`}
                  >
                    {jobTitle ||
                      "No job title"}
                  </div>
                </div>

                {/* CONTACT */}
                <div
                  className={`group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-white/[0.035] hover:bg-white/[0.05]"
                      : "bg-zinc-50 hover:bg-zinc-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-white/[0.06]"
                          : "bg-white"
                      }`}
                    >
                      <Phone className="h-4 w-4" />
                    </div>

                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        isDark
                          ? "text-zinc-700"
                          : "text-zinc-400"
                      }`}
                    />
                  </div>

                  <div
                    className={`mt-5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      isDark
                        ? "text-zinc-600"
                        : "text-zinc-400"
                    }`}
                  >
                    Contact
                  </div>

                  <div
                    className={`mt-2 truncate text-sm font-bold ${
                      isDark
                        ? "text-white"
                        : "text-zinc-900"
                    }`}
                  >
                    {mobilePhone ||
                      "No phone"}
                  </div>

                  <div
                    className={`mt-1 truncate text-xs ${
                      isDark
                        ? "text-zinc-500"
                        : "text-zinc-500"
                    }`}
                  >
                    {email ||
                      "No email"}
                  </div>
                </div>

                {/* LOCATION */}
                <div
                  className={`group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-white/[0.035] hover:bg-white/[0.05]"
                      : "bg-zinc-50 hover:bg-zinc-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isDark
                          ? "bg-white/[0.06]"
                          : "bg-white"
                      }`}
                    >
                      <MapPin className="h-4 w-4" />
                    </div>

                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        isDark
                          ? "text-zinc-700"
                          : "text-zinc-400"
                      }`}
                    />
                  </div>

                  <div
                    className={`mt-5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      isDark
                        ? "text-zinc-600"
                        : "text-zinc-400"
                    }`}
                  >
                    Location
                  </div>

                  <div
                    className={`mt-2 truncate text-sm font-bold ${
                      isDark
                        ? "text-white"
                        : "text-zinc-900"
                    }`}
                  >
                    {[
                      postalCode,
                      city,
                    ]
                      .filter(Boolean)
                      .join(" ") ||
                      "No location"}
                  </div>

                  <div
                    className={`mt-1 truncate text-xs ${
                      isDark
                        ? "text-zinc-500"
                        : "text-zinc-500"
                    }`}
                  >
                    {[
                      stateProvince,
                      country,
                    ]
                      .filter(Boolean)
                      .join(", ") ||
                      "No region"}
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Profile;