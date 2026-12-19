import React, { useEffect, useMemo, useRef, useState } from "react";
import "./SelectLanguage.css";
import SingleLanguage from "./SingleLanguage";
import { dataLocalStorage } from "./dataLocalStorage";
const england = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const german = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
import { useDispatch, useSelector } from "react-redux";
import { chooseLanguage } from "../../store/actions/languageAction";
import { MdKeyboardArrowDown } from "react-icons/md";

function SelectLanguage({ variant = "navbar" }) {
  const dispatch = useDispatch();
  const language = useSelector((state) => state.language.language);

  const [open, setOpen] = useState(false);
  const closeTimeoutRef = useRef(null);

  const languages = useMemo(
    () => [
      { value: "en-GB", lang: "EN", flag: england },
      { value: "de-DE", lang: "GE", flag: german },
    ],
    []
  );

  const currentLocale = dataLocalStorage.getLocale() || "de-DE";

  const currentFlag = useMemo(() => {
    if (currentLocale === "en-GB") return england;
    if (currentLocale === "de-DE") return german;
    return england;
  }, [currentLocale]);

  const handleLanguageChange = (lang, locale) => {
    dispatch(chooseLanguage(locale));
    dataLocalStorage.setLanguage(lang);
    dataLocalStorage.setLocale(locale);
    setOpen(false);
  };

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 800); // change to 3000 if you want 3 seconds
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`lang-select ${variant}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`lang-trigger ${open ? "active" : ""}`}>
        <img src={currentFlag} alt="selected flag" />
        <MdKeyboardArrowDown className={`arrow ${open ? "rotate" : ""}`} />
      </div>

      <div className={`lang-dropdown ${open ? "open" : ""}`}>
        {languages
          .slice()
          .sort((a, b) => a.lang.localeCompare(b.lang))
          .map((thisLang, i) => (
            <SingleLanguage
              key={i}
              value={thisLang.value}
              handleLanguageChange={() =>
                handleLanguageChange(thisLang.lang, thisLang.value)
              }
              styles={thisLang.value === language ? "selected" : ""}
              language={thisLang.lang}
              flag={thisLang.flag}
            />
          ))}
      </div>
    </div>
  );
}

export default SelectLanguage;