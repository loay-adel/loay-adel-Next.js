"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiInstagram,
  FiFacebook,
  FiMessageCircle,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
  FiClock,
  FiTarget,
  FiBriefcase,
  FiHelpCircle,
  FiCode,
  FiShoppingCart,
  FiLayout,
  FiSmartphone,
  FiServer,
  FiTool,
  FiUsers,
} from "react-icons/fi";

// Sanitization function
const sanitizeInput = (input) => {
  if (!input) return "";
  let sanitized = input.replace(/<[^>]*>/g, "");
  sanitized = sanitized.replace(/javascript:/gi, "");
  sanitized = sanitized.replace(/on\w+\s*=/gi, "");
  sanitized = sanitized.trim();
  sanitized = sanitized.slice(0, 1000);
  return sanitized;
};

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  if (!phone) return true;
  const phoneRegex =
    /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,6}[-\s\.]?[0-9]{1,6}$/;
  return phoneRegex.test(phone);
};

const Contact = () => {
  const t = useTranslations("contact");
  const locale = useLocale();
  const { theme } = useTheme();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    projectType: "",
    projectScope: "",
    timeline: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_Service_ID;
  const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_Template_ID;
  const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_Public_KEY;

  // Subject options
  const subjectOptions = [
    { value: "project_inquiry", label: t("subjects.project_inquiry") },
    { value: "collaboration", label: t("subjects.collaboration") },
    { value: "job_opportunity", label: t("subjects.job_opportunity") },
    { value: "support", label: t("subjects.support") },
    { value: "feedback", label: t("subjects.feedback") },
    { value: "other", label: t("subjects.other") },
  ];

  // Project type options
  const projectTypeOptions = [
    {
      value: "corporate_website",
      label: t("projectTypes.corporate_website"),
      icon: FiLayout,
    },
    {
      value: "ecommerce",
      label: t("projectTypes.ecommerce"),
      icon: FiShoppingCart,
    },
    {
      value: "web_application",
      label: t("projectTypes.web_application"),
      icon: FiCode,
    },
    {
      value: "portfolio",
      label: t("projectTypes.portfolio"),
      icon: FiBriefcase,
    },
    {
      value: "landing_page",
      label: t("projectTypes.landing_page"),
      icon: FiTarget,
    },
    { value: "dashboard", label: t("projectTypes.dashboard"), icon: FiLayout },
    {
      value: "api_integration",
      label: t("projectTypes.api_integration"),
      icon: FiServer,
    },
    {
      value: "maintenance",
      label: t("projectTypes.maintenance"),
      icon: FiTool,
    },
    { value: "consulting", label: t("projectTypes.consulting"), icon: FiUsers },
    {
      value: "other_project",
      label: t("projectTypes.other_project"),
      icon: FiCode,
    },
  ];

  // Project Scope options
  const projectScopeOptions = [
    { value: "basic", label: t("projectScope.basic"), icon: FiTarget },
    { value: "standard", label: t("projectScope.standard"), icon: FiTarget },
    { value: "premium", label: t("projectScope.premium"), icon: FiTarget },
    {
      value: "enterprise",
      label: t("projectScope.enterprise"),
      icon: FiTarget,
    },
    { value: "not_sure", label: t("projectScope.not_sure"), icon: FiTarget },
  ];

  // Timeline options
  const timelineOptions = [
    { value: "asap", label: t("timeline.asap"), icon: FiClock },
    { value: "1_2_weeks", label: t("timeline.1_2_weeks"), icon: FiClock },
    { value: "1_month", label: t("timeline.1_month"), icon: FiClock },
    { value: "1_3_months", label: t("timeline.1_3_months"), icon: FiClock },
    { value: "3_6_months", label: t("timeline.3_6_months"), icon: FiClock },
    {
      value: "flexible",
      label: t("timeline.flexible_timeline"),
      icon: FiClock,
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue = name === "message" ? sanitizeInput(value) : value;
    setFormData((prev) => ({ ...prev, [name]: sanitizedValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name || formData.name.length < 2) {
      newErrors.name = t("errors.nameRequired");
    }

    if (!formData.email) {
      newErrors.email = t("errors.emailRequired");
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t("errors.emailInvalid");
    }

    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = t("errors.phoneInvalid");
    }

    if (!formData.subject) {
      newErrors.subject = t("errors.subjectRequired");
    }

    if (!formData.message || formData.message.length < 10) {
      newErrors.message = t("errors.messageRequired");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const sanitizedData = {
        name: sanitizeInput(formData.name),
        email: sanitizeInput(formData.email),
        phone: sanitizeInput(formData.phone),
        subject:
          subjectOptions.find((opt) => opt.value === formData.subject)?.label ||
          formData.subject,
        projectType:
          projectTypeOptions.find((opt) => opt.value === formData.projectType)
            ?.label || formData.projectType,
        projectScope:
          projectScopeOptions.find((opt) => opt.value === formData.projectScope)
            ?.label || formData.projectScope,
        timeline:
          timelineOptions.find((opt) => opt.value === formData.timeline)
            ?.label || formData.timeline,
        message: sanitizeInput(formData.message),
      };

      const templateParams = {
        from_name: sanitizedData.name,
        from_email: sanitizedData.email,
        phone: sanitizedData.phone || t("form.notProvided"),
        subject: sanitizedData.subject,
        project_type: sanitizedData.projectType || t("form.notProvided"),
        project_scope: sanitizedData.projectScope || t("form.notProvided"),
        timeline: sanitizedData.timeline || t("form.notProvided"),
        message: sanitizedData.message,
        to_name: "Loay Adel",
        reply_to: sanitizedData.email,
      };

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY,
      );

      if (response.status === 200) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          projectType: "",
          projectScope: "",
          timeline: "",
          message: "",
        });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: FiGithub,
      url: "https://github.com/loay-adel",
      color: "hover:text-gray-900 dark:hover:text-white",
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      url: "https://linkedin.com/in/loay-adel1",
      color: "hover:text-[#0077b5]",
    },
    {
      name: "Twitter",
      icon: FiTwitter,
      url: "https://twitter.com/loay-adel12",
      color: "hover:text-[#1DA1F2]",
    },
    {
      name: "Instagram",
      icon: FiInstagram,
      url: "https://instagram.com/loay-adel1",
      color: "hover:text-[#E4405F]",
    },
    {
      name: "Facebook",
      icon: FiFacebook,
      url: "https://facebook.com/loay-adel10",
      color: "hover:text-[#1877F2]",
    },
    {
      name: "WhatsApp",
      icon: FiMessageCircle,
      url: "https://wa.me/01507999671",
      color: "hover:text-[#25D366]",
    },
  ];

  const contactInfo = [
    {
      icon: FiMail,
      label: t("info.email"),
      value: "loay-adel@outlook.com",
      link: "mailto:loay-adel@outlook.com",
    },
    {
      icon: FiPhone,
      label: t("info.phone"),
      value: "+20 1123 55 2436",
      link: "tel:+201123552436",
    },
    {
      icon: FiMapPin,
      label: t("info.location"),
      value: t("info.address"),
      link: null,
    },
  ];

  const renderSelectField = (
    name,
    options,
    placeholder,
    required = false,
    icon = null,
  ) => (
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        {t(`form.${name}`)}{" "}
        {required && <span className="text-red-500">*</span>}
        {!required && (
          <span className="text-xs text-muted-foreground ml-2">
            ({t("form.optional")})
          </span>
        )}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>
        )}
        <select
          name={name}
          value={formData[name]}
          aria-label={placeholder}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg bg-card border border-border focus:border-cyan-500 focus:outline-none transition-colors ${
            icon ? "pl-10" : ""
          } ${errors[name] ? "border-red-500" : ""}`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {errors[name] && (
        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
          <FiAlertCircle className="w-3 h-3" />
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section
      className="relative py-20 px-4 min-h-screen overflow-hidden bg-background"
      id="contact"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/[0.04] blur-[120px] rounded-full" />
      </div>

      <div
        className="container mx-auto max-w-6xl relative z-10"
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <div className="flex items-center flex-col text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4"
          >
            <FiMessageCircle className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">
              {t("badge")}
            </span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.2]">
            {t("title")}{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-sky-400 min-h-[1.1em] inline-block">
              {t("highlight")}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6"
          >
            <p className="max-w-2xl text-lg text-muted-foreground">
              {t("subtitle")}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                    <info.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {info.label}
                    </p>
                    {info.link ? (
                      <Link
                        href={info.link}
                        className="text-foreground hover:text-cyan-400 transition-colors font-medium"
                      >
                        {info.value}
                      </Link>
                    ) : (
                      <p className="text-foreground font-medium">
                        {info.value}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-6">
              <span className="text-lg font-semibold text-foreground mb-4">
                {t("social.title")}
              </span>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    aria-label={`link to my${social.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className={`p-3 rounded-xl bg-card border border-border transition-all duration-300 ${social.color} hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5`}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-sky-500/5 border border-cyan-500/20 mt-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <FiHelpCircle className="w-5 h-5 text-cyan-400" />
                <span className="font-semibold text-foreground">
                  {t("quickResponse.title")}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t("quickResponse.message")}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t("form.name")} <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t("form.namePlaceholder")}
                  className={`bg-card border-border focus:border-cyan-500 ${errors.name ? "border-red-500" : ""}`}
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t("form.email")} <span className="text-red-500">*</span>
                </label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("form.emailPlaceholder")}
                  className={`bg-card border-border focus:border-cyan-500 ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t("form.phone")}{" "}
                  <span className="text-xs text-muted-foreground">
                    ({t("form.optional")})
                  </span>
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t("form.phonePlaceholder")}
                  className={`bg-card border-border focus:border-cyan-500 ${errors.phone ? "border-red-500" : ""}`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>

              {renderSelectField(
                "subject",
                subjectOptions,
                t("form.subjectPlaceholder"),
                true,
              )}
              {renderSelectField(
                "projectType",
                projectTypeOptions,
                t("form.projectTypePlaceholder"),
                false,
                <FiCode className="w-4 h-4" />,
              )}
              {renderSelectField(
                "projectScope",
                projectScopeOptions,
                t("form.projectScopePlaceholder"),
                false,
                <FiTarget className="w-4 h-4" />,
              )}
              {renderSelectField(
                "timeline",
                timelineOptions,
                t("form.timelinePlaceholder"),
                false,
                <FiClock className="w-4 h-4" />,
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t("form.message")} <span className="text-red-500">*</span>
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("form.messagePlaceholder")}
                  rows={5}
                  className={`bg-card border-border focus:border-cyan-500 resize-none ${errors.message ? "border-red-500" : ""}`}
                />
                {errors.message && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" />
                    {errors.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                aria-label="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-semibold py-6 transition-all duration-300 hover:scale-105"
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="mr-2 w-4 h-4 animate-spin" />
                    {t("form.sending")}
                  </>
                ) : (
                  <>
                    <FiSend className="mr-2 w-4 h-4" />
                    {t("form.send")}
                  </>
                )}
              </Button>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm flex items-center gap-2"
                >
                  <FiCheckCircle className="w-4 h-4 flex-shrink-0" />
                  {t("form.success")}
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-2"
                >
                  <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
                  {t("form.error")}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
