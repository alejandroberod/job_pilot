import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

export interface GeneratedExperience {
  company: string;
  title: string;
  dates: string;
  bullets: string[];
}

interface ResumePDFProps {
  profile: {
    full_name: string;
    email: string;
    phone?: string | null;
    location?: string | null;
    linkedin_url?: string | null;
    portfolio_url?: string | null;
    skills?: string[] | null;
    education?: {
      degree?: string | null;
      field?: string | null;
      institution?: string | null;
      year?: string | number | null;
    } | null;
  };
  generatedContent: {
    summary: string;
    experiences: GeneratedExperience[];
  };
}

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#101828",
    paddingTop: 40,
    paddingBottom: 40,
    paddingHorizontal: 48,
    lineHeight: 1.4,
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#7C5CFC",
    paddingBottom: 14,
  },
  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: "#101828",
    marginBottom: 6,
  },
  contactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  contactItem: {
    fontSize: 9,
    color: "#6A7282",
  },
  contactSeparator: {
    fontSize: 9,
    color: "#99A1AF",
  },
  section: {
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#7C5CFC",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E7EAF3",
    paddingBottom: 3,
  },
  summaryText: {
    fontSize: 10,
    color: "#374151",
    lineHeight: 1.5,
  },
  experienceEntry: {
    marginBottom: 10,
  },
  experienceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 3,
  },
  experienceTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#101828",
  },
  experienceCompany: {
    fontSize: 10,
    color: "#6A7282",
  },
  experienceDates: {
    fontSize: 9,
    color: "#99A1AF",
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 2,
    paddingLeft: 4,
  },
  bulletDot: {
    fontSize: 10,
    color: "#7C5CFC",
    marginRight: 5,
    marginTop: 0,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.5,
    color: "#374151",
    lineHeight: 1.45,
  },
  skillsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  skillTag: {
    fontSize: 9,
    color: "#374151",
    backgroundColor: "#F3F0FF",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  educationTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#101828",
  },
  educationSub: {
    fontSize: 9.5,
    color: "#6A7282",
    marginTop: 1,
  },
});

function ContactSeparator() {
  return <Text style={styles.contactSeparator}>·</Text>;
}

export function ResumePDF({ profile, generatedContent }: ResumePDFProps) {
  const { full_name, email, phone, location, linkedin_url, portfolio_url, skills, education } =
    profile;
  const { summary, experiences } = generatedContent;

  const contactItems: string[] = [email];
  if (phone) contactItems.push(phone);
  if (location) contactItems.push(location);
  if (linkedin_url) contactItems.push(linkedin_url);
  if (portfolio_url) contactItems.push(portfolio_url);

  const hasSkills = skills && skills.length > 0;
  const hasEducation =
    education && (education.degree || education.institution || education.field);
  const hasExperience = experiences && experiences.length > 0;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{full_name || "Full Name"}</Text>
          <View style={styles.contactRow}>
            {contactItems.map((item, i) => (
              <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                {i > 0 && <ContactSeparator />}
                <Text style={styles.contactItem}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Professional Summary */}
        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>Professional Summary</Text>
            <Text style={styles.summaryText}>{summary}</Text>
          </View>
        )}

        {/* Work Experience */}
        {hasExperience && (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>Work Experience</Text>
            {experiences.map((exp, i) => (
              <View key={i} style={styles.experienceEntry}>
                <View style={styles.experienceHeader}>
                  <View>
                    <Text style={styles.experienceTitle}>{exp.title}</Text>
                    <Text style={styles.experienceCompany}>{exp.company}</Text>
                  </View>
                  <Text style={styles.experienceDates}>{exp.dates}</Text>
                </View>
                {exp.bullets.map((bullet, j) => (
                  <View key={j} style={styles.bulletRow}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{bullet}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {hasSkills && (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>Skills</Text>
            <View style={styles.skillsWrap}>
              {skills!.map((skill, i) => (
                <Text key={i} style={styles.skillTag}>
                  {skill}
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Education */}
        {hasEducation && (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>Education</Text>
            <Text style={styles.educationTitle}>
              {[education!.degree, education!.field].filter(Boolean).join(" in ")}
            </Text>
            <Text style={styles.educationSub}>
              {[education!.institution, education!.year].filter(Boolean).join(", ")}
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
}
