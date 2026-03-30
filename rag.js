/**
 * JG University — Client-Side RAG Engine
 * Uses TF-IDF + Cosine Similarity for retrieval
 * No external APIs required — Free & Unlimited
 */

const JG_KNOWLEDGE_BASE = [
  // ── GENERAL ───────────────────────────────────────
  {
    id: "gen_1",
    topic: "general",
    tags: ["about", "establish", "overview", "what is", "history", "trust", "ugc", "aiu"],
    text: `JG University is a private, tech-driven university established in 2019 in Ahmedabad, Gujarat. It is sponsored by the ASIA (Ahmedabad South Indian Association) Charitable Trust, which has been in education since 1965 and manages 17 colleges and 3 schools. The university is approved and recognized by the UGC (University Grants Commission) and AIU (Association of Indian Universities). It is a rising institution known for new-age programs in AI, ML, Data Science, and Cybersecurity.`
  },
  {
    id: "gen_2",
    topic: "location",
    tags: ["location", "address", "campus", "drive-in road", "thaltej", "where", "how to reach", "distance", "airport", "railway"],
    text: `JG University is located at ASIA Campus, Drive-In Road, Thaltej, Ahmedabad, Gujarat - 380054. The campus is approximately 18 kilometres from Ahmedabad Airport and 25 kilometres from Ahmedabad Railway Station. The university also has a city office at 7th Floor, Viswanath Northview, University Road, Opposite LD College, Ahmedabad. A new campus is also under development at Uvarsad, Gandhinagar.`
  },
  {
    id: "gen_3",
    topic: "recognition",
    tags: ["recognition", "ugc", "aiu", "nep", "approved", "accredited", "government"],
    text: `JG University is recognized by the UGC (University Grants Commission) and accredited by the AIU (Association of Indian Universities). It is NEP 2020 compliant, meaning its programs align with the National Education Policy 2020. It holds various recognitions as an emerging university in India and a leader in Gujarat for new-age education.`
  },
  {
    id: "gen_4",
    topic: "vision_mission",
    tags: ["vision", "mission", "values", "goal", "philosophy"],
    text: `JG University's vision is to make students capable of exploring multiple opportunities to become effective leaders equipped with desired values and skills. Its mission is to provide education of global standards to enrich, empower, and enable students to become socially and ethically responsible individuals. The university emphasizes knowledge beyond books.`
  },
  {
    id: "gen_5",
    topic: "campus_size",
    tags: ["campus size", "acres", "large", "25 acre"],
    text: `JG University has a sprawling 25-acre campus at Drive-In Road, Thaltej, Ahmedabad. A new, expanded campus is also in development at Uvarsad, Gandhinagar, which is designed to be accessible for differently-abled individuals.`
  },
  {
    id: "gen_6",
    topic: "international",
    tags: ["international", "collaboration", "carleton", "canada", "foreign university", "global", "exchange"],
    text: `JG University has international collaborations with Carleton University, located in Ottawa, Ontario, Canada. The university works with foreign universities for curriculum development, delivery, and student exchange programs. This helps provide students with a global perspective and cross-cultural learning experiences.`
  },
  {
    id: "gen_7",
    topic: "schools_inside",
    tags: ["schools", "departments", "faculties", "computing", "management", "commerce", "law", "design"],
    text: `JG University has the following schools: School of Computing, School of Management, School of Commerce, School of Law, School of Interior Design, and School of Continuing Education. Each school offers specialized programs catering to different career goals.`
  },

  // ── COURSES ──────────────────────────────────────
  {
    id: "courses_1",
    topic: "courses_overview",
    tags: ["courses", "programs", "streams", "how many", "53 courses", "list", "all courses"],
    text: `JG University offers over 53 courses across 6 streams: Engineering, Business & Management Studies, IT & Software, Architecture & Planning, Data Science, and Banking, Finance & Insurance. Programs span undergraduate (UG), postgraduate (PG), and doctoral levels.`
  },
  {
    id: "courses_2",
    topic: "btech",
    tags: ["b.tech", "btech", "engineering", "computer science", "cse", "coe", "it", "information technology", "ai", "ml", "artificial intelligence", "machine learning", "data science"],
    text: `B.Tech programs at JG University (4 years): B.Tech in Computer Science and Engineering (CSE), B.Tech in Artificial Intelligence and Machine Learning (AI-ML), B.Tech in Artificial Intelligence and Data Science (AI-DS), B.Tech in Information Technology (IT), B.Tech in Computer Engineering (CE). All B.Tech programs are 4 years (8 semesters). Admission requires Class 12 PCM with 45% marks plus JEE Main or GUJCET scores. Total fee: ₹3,00,000 for full 4 years (₹37,500 per semester).`
  },
  {
    id: "courses_3",
    topic: "bba",
    tags: ["bba", "business administration", "management", "undergraduate business"],
    text: `BBA (Bachelor of Business Administration) at JG University is a 3-year program. JG University also offers BBA (Hons), Integrated BBA + MBA (5 years), and Integrated BBA + MBA in Aviation, Hospitality & Travel Management (5 years). BBA eligibility: 10+2 with minimum 45%. Fee: ₹34,000 per semester for standard BBA; BBA (Hons): ₹34,500 per semester.`
  },
  {
    id: "courses_4",
    topic: "mba",
    tags: ["mba", "master of business administration", "postgraduate management", "pgdm"],
    text: `MBA at JG University is a 2-year program with multiple specializations: Business Analytics, Finance, Human Resource Management (HRM), Marketing, Entrepreneurship, and International Accounting & Taxation. Admission via CMAT, CAT, XMAT, GMAT, XAT, NMAT, MAT, SNAP, GRE, or JGET followed by a personal interview. Eligibility: Graduation with 50% marks. Fee: ₹40,500 per semester.`
  },
  {
    id: "courses_5",
    topic: "bca_mca",
    tags: ["bca", "mca", "computer application", "bachelor computer", "master computer"],
    text: `BCA (Bachelor of Computer Applications) is a 3-year program with fees ranging from ₹1.95 Lakhs to ₹3.95 Lakhs. Integrated BCA + MCA is a 5-year program. MCA (Master of Computer Applications) is a 2-year program, fee ₹1.56 Lakhs for the full program. MCA eligibility: Graduation with 50% marks and a CMAT score.`
  },
  {
    id: "courses_6",
    topic: "law",
    tags: ["llb", "llm", "law", "legal", "lawyer", "advocate"],
    text: `JG University offers LLB (3 years, 6 semesters) — eligibility: Graduation with 45% marks, fee: ₹1.8 Lakhs for 3 years. LLM (Master of Laws, 2 years, 4 semesters) — eligibility: LLB with 50% marks, fee: ₹1.4 Lakhs for 2 years.`
  },
  {
    id: "courses_7",
    topic: "commerce",
    tags: ["bcom", "b.com", "mcom", "m.com", "commerce", "accountancy"],
    text: `B.Com (Bachelor of Commerce) at JG University is a 3-year program with a fee of ₹25,000 per semester. M.Com (Master of Commerce) is a 2-year program with a fee of ₹60,000 per semester.`
  },
  {
    id: "courses_8",
    topic: "data_science_ai",
    tags: ["data science", "ai", "ml", "deep learning", "artificial intelligence", "machine learning", "continuing education"],
    text: `JG University is particularly strong in Data Science, AI, and ML. Programs include B.Tech in AI-ML, B.Tech in AI-DS, and specialized certifications under JG School of Continuing Education: Data Science & AI-ML & Deep Learning, Cyber Security (Application & Risk Management), Cyber Security (Architecture & Operations), FinTech & Financial Services, Full Stack Architecture, Industrial IoT, and International Business Analytics.`
  },
  {
    id: "courses_9",
    topic: "integrated_programs",
    tags: ["integrated", "5 year", "dual degree", "bba mba", "bsc msc", "bca mca"],
    text: `Integrated programs at JG University: Integrated BBA + MBA (5 years, ₹4.8 Lakhs total / ₹1,20,000 per year), Integrated BCA + MCA (5 years), Integrated B.Sc + M.Sc in Information Technology (5 years, ₹3.4 Lakhs total / ₹50,000 per semester), and Integrated BBA + MBA in Aviation, Hospitality & Travel Management (5 years).`
  },
  {
    id: "courses_10",
    topic: "phd",
    tags: ["phd", "doctorate", "doctoral", "research", "net", "slet"],
    text: `JG University offers Ph.D. (Doctoral) programs. Candidates holding an M.Phil. degree (entrance-based admission) or those who have qualified NET/SLET are exempt from the Ph.D. entrance test, but admission depends on performance in Group Discussion and Viva Voce rounds. Minimum qualification for Ph.D. is a Master's degree with at least 55% marks.`
  },
  {
    id: "courses_11",
    topic: "design",
    tags: ["b.design", "bdesign", "interior design", "design"],
    text: `JG University offers B.Design (4 years) under the School of Interior Design. This program equips students with creative and technical design skills for interior and spatial design careers.`
  },
  {
    id: "courses_12",
    topic: "msc_it",
    tags: ["msc", "m.sc", "information technology", "msc it", "postgraduate it"],
    text: `M.Sc in Information Technology at JG University is a 2-year program with a total fee of ₹2.6 Lakhs (₹1.3 Lakhs per year, or ₹65,000 per semester). Eligibility: Graduation degree with minimum 50% marks.`
  },

  // ── FEES ─────────────────────────────────────────
  {
    id: "fees_1",
    topic: "fees_overview",
    tags: ["fees", "cost", "tuition", "how much", "price", "charges", "payment"],
    text: `JG University Fee Summary 2025–26: B.Tech: ₹3 Lakhs (4 years) / ₹37,500 per semester. BBA: ₹34,000/semester. BBA Hons: ₹34,500/semester. MBA: ₹40,500/semester. BCA: ₹1.95–3.95 Lakhs (3 years). MCA: ₹1.56 Lakhs (2 years). M.Sc IT: ₹2.6 Lakhs (2 years). LLB: ₹1.8 Lakhs (3 years). LLM: ₹1.4 Lakhs (2 years). B.Com: ₹25,000/semester. M.Com: ₹60,000/semester. Integrated BBA+MBA: ₹4.8 Lakhs (5 years). B.Sc+M.Sc IT: ₹3.4 Lakhs (5 years).`
  },
  {
    id: "fees_2",
    topic: "additional_fees",
    tags: ["additional fees", "enrollment", "erp", "exam fees", "security deposit", "id card", "extra charges"],
    text: `Additional fees at JG University: Enrollment fee: ₹3,000. ERP fee: ₹2,500. Examination fees: ₹1,500–₹3,000 per semester. Refundable Security Deposit: ₹10,000 at admission (refunded at course completion). ID Card fee: ₹100. These are one-time or per-semester charges on top of tuition fees.`
  },

  // ── ADMISSIONS ──────────────────────────────────
  {
    id: "admission_1",
    topic: "admission_process",
    tags: ["apply", "how to apply", "admission process", "apply now", "online", "offline", "registration"],
    text: `JG University offers a fully online admission process. Visit jguni.in, click "Apply Now", complete the registration form, upload required documents, and submit. Candidates can also visit the campus and submit applications offline. Counselors guide applicants through the process. Admission is merit-based — higher 12th-grade marks improve selection chances.`
  },
  {
    id: "admission_2",
    topic: "entrance_exams",
    tags: ["entrance exam", "jee", "gujcet", "cmat", "cat", "jget", "xat", "gmat", "nmat", "mat", "snap", "gre", "entrance test"],
    text: `JG University accepts the following entrance exams: For B.Tech: JEE Main, GUJCET. For MBA/MCA: CMAT, CAT, XMAT, GMAT, XAT, NMAT, MAT, SNAP, GRE, or the university's own JGET (JG University Entrance Test). JGET is JG University's proprietary entrance test conducted throughout the year.`
  },
  {
    id: "admission_3",
    topic: "eligibility_btech",
    tags: ["eligibility btech", "btech requirement", "12th marks", "pcm", "physics chemistry math"],
    text: `B.Tech eligibility at JG University: Candidates must have passed Class 12 (HSC) with Physics, Chemistry, and Mathematics with a minimum of 45% marks. Entrance exam scores from JEE Main or GUJCET are also required. Admission is merit-based.`
  },
  {
    id: "admission_4",
    topic: "eligibility_pg",
    tags: ["eligibility pg", "mba eligibility", "mca eligibility", "msc eligibility", "postgraduate requirement", "graduation"],
    text: `Postgraduate eligibility at JG University: MBA — Graduation with 50% + entrance exam (CMAT/CAT etc.) + personal interview. MCA — Graduation with 50% + CMAT score. M.Sc IT — Graduation with 50%. M.Com — Graduation with 50%. LLM — LLB with 50%. Ph.D. — Master's with 55% plus entrance test (NET/SLET exempted candidates skip entrance test).`
  },
  {
    id: "admission_5",
    topic: "international_students",
    tags: ["international", "foreign students", "ib", "cambridge", "overseas", "nri"],
    text: `International students can apply through JG School of Continuing Education. Students with qualifications from IB, Cambridge, or equivalent international boards are evaluated based on their qualifications. They may be required to appear for JGET unless exempted by GRE, GMAT, or CAT scores.`
  },
  {
    id: "admission_6",
    topic: "eligibility_bba_bca",
    tags: ["eligibility bba", "eligibility bca", "bba requirement", "bca requirement", "10+2"],
    text: `BBA and BCA eligibility at JG University: Candidates must have passed 10+2 (HSC) or equivalent examination from a recognized board with a minimum of 45% marks.`
  },

  // ── SCHOLARSHIPS ─────────────────────────────────
  {
    id: "scholarship_1",
    topic: "scholarships",
    tags: ["scholarship", "financial aid", "discount", "waiver", "merit", "mysy", "pm yashashvi", "free", "concession"],
    text: `JG University offers scholarships: Merit-cum-Means Scholarships of up to 50% on tuition fees for eligible students. Government scholarships facilitated: PM Yashashvi Yojana and MYSY (Mukhyamantri Yuva Swavalamban Yojana). Scholarships are based on merit and financial need. Students should inquire with the admissions office for specific eligibility criteria and documentation.`
  },

  // ── CAMPUS FACILITIES ───────────────────────────
  {
    id: "facility_1",
    topic: "facilities",
    tags: ["facilities", "infrastructure", "lab", "library", "cafeteria", "wifi", "auditorium", "sports", "gym", "iiot", "cyber bay"],
    text: `JG University campus facilities: IIoT (Industrial Internet of Things) Lab, Cyber Bay (cybersecurity lab), Tech-Enabled Advanced Library, Rooftop Cafeteria, Wi-Fi Enabled Campus (entire campus), Sports Facility (basketball, volleyball, cricket, football), Fitness Area (gym, yoga spaces), Multipurpose Auditorium, Entrepreneurship Centre, Incubation Centre, 24x7 accessibility for students and faculty, air-conditioned classrooms, and medical consultation/first-aid support.`
  },
  {
    id: "facility_2",
    topic: "hostel",
    tags: ["hostel", "accommodation", "stay", "dorm", "boarding", "living"],
    text: `JG University has hostel facilities available on campus. For specific hostel fee details and availability, contact the university admissions office at jguni.in or visit the campus directly.`
  },
  {
    id: "facility_3",
    topic: "clubs_activities",
    tags: ["clubs", "activities", "events", "cultural", "garba", "festival", "student life", "extracurricular", "sports tournament"],
    text: `JG University student life includes: Annual cultural events like "JG Na Jordaar Garba" and "Joyous Gathering" (Bollywood days, DJ nights, ramp walks). Student clubs including Generation Green Club. Sports tournaments (chess, basketball, etc.). Industrial visits (e.g., Akshaya Patra). Interactive sessions with guest speakers and industry professionals. Social initiatives like cleanliness drives and voting awareness campaigns.`
  },

  // ── PLACEMENTS ───────────────────────────────────
  {
    id: "placement_1",
    topic: "placements",
    tags: ["placement", "job", "salary", "lpa", "package", "recruit", "career", "campus placement", "average salary"],
    text: `JG University Placements: Average salary package: ₹6.5 LPA. Highest package reached: up to ₹25 LPA. Placement rate: approximately 70–92% for eligible students depending on program. The university has a dedicated Placement Department managing on-campus recruitments, internship drives, and career counseling.`
  },
  {
    id: "placement_2",
    topic: "top_recruiters",
    tags: ["top recruiters", "companies", "tcs", "amazon", "infosys", "microsoft", "wipro", "ibm", "deloitte", "hiring", "isro"],
    text: `Top recruiters at JG University: Technology & IT: TCS, Amazon, Infosys, Microsoft, Wipro, HCL, Accenture, Capgemini, Softvan, Electromech, Samyak Infotech, Aventure Systems LLC. Finance & Consulting: Deloitte, PwC, ICICI, HDFC. Other: ISRO and IBM also provide internship opportunities. The university follows an Industry Partnership model.`
  },
  {
    id: "placement_3",
    topic: "internships",
    tags: ["internship", "training", "on the job", "capstone", "project", "industry experience"],
    text: `JG University offers cross-cultural and cross-sectoral internship opportunities, full-pay on-the-job training programs, and course-embedded Capstone projects. ISRO and IBM also provide internship opportunities to JG University students. The Industry Partnership model connects students directly with companies.`
  },
  {
    id: "placement_4",
    topic: "mentorship",
    tags: ["mentor", "guidance", "counseling", "advisor", "mentor program"],
    text: `At JG University, each student is assigned experienced and qualified mentors who guide them and make them aware of the real industrial world, helping them make informed career decisions. The mentorship program is a key distinguishing feature of JG University's student support system.`
  },

  // ── ACADEMIC FEATURES ───────────────────────────
  {
    id: "academic_1",
    topic: "teaching_approach",
    tags: ["teaching", "unique", "pedagogy", "industry experience", "faculty", "curriculum", "real world", "practical"],
    text: `JG University's unique teaching approach: Faculty with industry experience and academic expertise. Collaboration with foreign universities (Carleton University, Canada) for curriculum development. Hands-on experience with real-world industry use cases. Full-pay on-the-job training programs. Cross-cultural and cross-sectoral internships. Course-embedded Capstone projects. NEP 2020 compliant programs. Tech-enabled classrooms.`
  },
  {
    id: "academic_2",
    topic: "nep",
    tags: ["nep", "nep 2020", "national education policy", "compliant", "ugc compliant"],
    text: `Yes, JG University offers NEP 2020 and UGC compliant programs across all its schools. NEP 2020 compliance means students enjoy flexible learning options, multidisciplinary courses, and credit-based systems.`
  },

  // ── CONTACT ──────────────────────────────────────
  {
    id: "contact_1",
    topic: "contact",
    tags: ["contact", "phone", "email", "website", "office", "reach out", "enquiry", "apply"],
    text: `Contact JG University: Official Website: https://jguni.in. Campus: ASIA Campus, Drive-In Road, Thaltej, Ahmedabad – 380054. City Office: 7th Floor, Viswanath Northview, University Road, Opposite LD College, Ahmedabad. For admissions, visit jguni.in or walk into the campus. Counselors are available to assist applicants both online and offline.`
  },
  {
    id: "contact_2",
    topic: "admissions_when",
    tags: ["when", "admission open", "dates", "deadline", "calendar year", "session", "apply when"],
    text: `Admissions for JG University typically open early in the calendar year for the upcoming academic session (usually January–June). For current batch application deadlines and specific dates, visit jguni.in or contact the admissions office directly. Admission counselors are available year-round.`
  },

  // ── RANKINGS & RECOGNITION ──────────────────────
  {
    id: "rank_1",
    topic: "rankings",
    tags: ["ranking", "rank", "nirf", "award", "recognition", "top university", "emerging", "gujarat"],
    text: `JG University, being established in 2019, is recognized as a rapidly rising institution. It has received awards and recognitions as a top "emerging" university in India and a leader in Gujarat, particularly for AI, ML, Data Science, and Cybersecurity programs. Industry and educational platforms categorize it as a prominent institution based on modern curriculum, industry integration, and placement outcomes.`
  }
];

// ── TF-IDF RAG Engine ─────────────────────────────────────────

class RAGEngine {
  constructor(knowledgeBase) {
    this.kb = knowledgeBase;
    this.tfidf = this._buildTFIDF();
  }

  _tokenize(text) {
    return text.toLowerCase()
      .replace(/[^\w\s₹.]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 1 && !this._isStopword(t));
  }

  _isStopword(w) {
    const STOP = new Set(['the','a','an','is','are','was','were','be','been','being',
      'have','has','had','do','does','did','will','would','could','should','may',
      'might','can','to','of','in','on','at','by','for','with','and','or','but',
      'not','no','this','that','these','those','i','you','he','she','we','they',
      'it','its','my','your','our','their','what','when','where','who','how','which',
      'about','from','into','through','during','including','until','against','among',
      'per','up','out','as','so','if','then','than','each','all','also','just','more',
      'very','still','does','tell','me','please','get','give']);
    return STOP.has(w);
  }

  _buildTFIDF() {
    const docs = this.kb.map(item => {
      const combined = `${item.text} ${item.tags.join(' ')} ${item.topic}`;
      return this._tokenize(combined);
    });

    // Term frequencies per doc
    const tf = docs.map(tokens => {
      const freq = {};
      tokens.forEach(t => { freq[t] = (freq[t] || 0) + 1; });
      const max = Math.max(...Object.values(freq));
      Object.keys(freq).forEach(t => { freq[t] = freq[t] / max; });
      return freq;
    });

    // Document frequencies
    const df = {};
    docs.forEach(tokens => {
      new Set(tokens).forEach(t => { df[t] = (df[t] || 0) + 1; });
    });

    const N = docs.length;
    const idf = {};
    Object.keys(df).forEach(t => {
      idf[t] = Math.log((N + 1) / (df[t] + 1)) + 1;
    });

    // TF-IDF vectors
    const vectors = tf.map(freq => {
      const vec = {};
      Object.keys(freq).forEach(t => {
        vec[t] = freq[t] * (idf[t] || 1);
      });
      return vec;
    });

    return { vectors, idf };
  }

  _vectorize(query) {
    const tokens = this._tokenize(query);
    const freq = {};
    tokens.forEach(t => { freq[t] = (freq[t] || 0) + 1; });
    const max = Math.max(...Object.values(freq), 1);
    const vec = {};
    Object.keys(freq).forEach(t => {
      vec[t] = (freq[t] / max) * (this.tfidf.idf[t] || 2.5); // boost novel query terms
    });
    return vec;
  }

  _cosineSimilarity(vecA, vecB) {
    const keys = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
    let dot = 0, normA = 0, normB = 0;
    keys.forEach(k => {
      const a = vecA[k] || 0;
      const b = vecB[k] || 0;
      dot += a * b;
      normA += a * a;
      normB += b * b;
    });
    if (normA === 0 || normB === 0) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  _tagBoost(query, item) {
    const q = query.toLowerCase();
    let boost = 0;
    item.tags.forEach(tag => {
      if (q.includes(tag)) boost += 0.15;
    });
    if (q.includes(item.topic.replace(/_/g, ' '))) boost += 0.1;
    return boost;
  }

  retrieve(query, topK = 3) {
    const qVec = this._vectorize(query);
    const scores = this.kb.map((item, i) => ({
      item,
      score: this._cosineSimilarity(qVec, this.tfidf.vectors[i]) + this._tagBoost(query, item)
    }));

    scores.sort((a, b) => b.score - a.score);

    const relevant = scores.filter(s => s.score > 0.05).slice(0, topK);
    
    // If nothing found, return top result anyway
    if (relevant.length === 0 && scores.length > 0) {
      return [scores[0]];
    }
    return relevant;
  }

  generateResponse(query, retrieved) {
    if (!retrieved || retrieved.length === 0) {
      return {
        text: `I'm sorry, I don't have specific information about that. For the most accurate and up-to-date details, please visit **[jguni.in](https://jguni.in)** or contact the JG University admissions office directly.`,
        sources: []
      };
    }

    const topDocs = retrieved.map(r => r.item);
    const context = topDocs.map(d => d.text).join('\n\n');

    const response = this._formatResponse(query, topDocs);
    const sources = topDocs.map(d => d.topic.replace(/_/g, ' ')
      .split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));

    return { text: response, sources: [...new Set(sources)] };
  }

  _formatResponse(query, docs) {
    const q = query.toLowerCase();
    const primaryDoc = docs[0];
    const text = primaryDoc.text;

    // Detect intent and format accordingly
    if (q.includes('fee') || q.includes('cost') || q.includes('price') || q.includes('tuition') || q.includes('how much')) {
      return this._formatFeeResponse(query, docs);
    }
    if (q.includes('course') || q.includes('program') || q.includes('offer') || q.includes('stream')) {
      return this._formatCoursesResponse(query, docs);
    }
    if (q.includes('eligib') || q.includes('require') || q.includes('qualify') || q.includes('criteria')) {
      return this._formatEligibilityResponse(query, docs);
    }
    if (q.includes('placement') || q.includes('job') || q.includes('salary') || q.includes('recruit') || q.includes('package') || q.includes('lpa')) {
      return this._formatPlacementResponse(query, docs);
    }
    if (q.includes('scholarship') || q.includes('financial aid') || q.includes('discount') || q.includes('mysy') || q.includes('waiver')) {
      return this._formatScholarshipResponse(docs);
    }
    if (q.includes('facilit') || q.includes('campus') || q.includes('hostel') || q.includes('lab') || q.includes('library') || q.includes('sports')) {
      return this._formatFacilitiesResponse(query, docs);
    }
    if (q.includes('apply') || q.includes('admission') || q.includes('how to') || q.includes('process') || q.includes('register')) {
      return this._formatAdmissionResponse(query, docs);
    }
    if (q.includes('contact') || q.includes('address') || q.includes('phone') || q.includes('website') || q.includes('reach')) {
      return this._formatContactResponse(docs);
    }

    // Generic — clean up the text
    return this._cleanResponse(text) + `\n\nFor more details, visit **[jguni.in](https://jguni.in)**.`;
  }

  _cleanResponse(text) {
    // Convert key:value patterns to markdown bold
    return text.replace(/([A-Za-z\s.]+):/g, '**$1:**').replace(/\*\*\*\*/g, '**');
  }

  _formatFeeResponse(query, docs) {
    const allText = docs.map(d => d.text).join(' ');
    const lines = [];

    lines.push(`Here's the fee information for JG University:\n`);

    // Extract fee data
    const feePatterns = [
      { name: 'B.Tech', pattern: /B\.Tech[^₹]*₹([^,.]+)/i },
      { name: 'BBA', pattern: /BBA[^₹]*₹([^,.]+)/i },
      { name: 'MBA', pattern: /MBA[^₹]*₹([^,.]+)/i },
      { name: 'BCA', pattern: /BCA[^₹]*₹([^.]+)/i },
      { name: 'MCA', pattern: /MCA[^₹]*₹([^.]+)/i },
      { name: 'M.Sc IT', pattern: /M\.Sc[^₹]*₹([^.]+)/i },
      { name: 'LLB', pattern: /LLB[^₹]*₹([^.]+)/i },
      { name: 'LLM', pattern: /LLM[^₹]*₹([^.]+)/i },
    ];

    // Return the doc text cleaned
    const relevantDocs = docs.filter(d => d.topic.includes('fee') || d.topic.includes('courses'));
    const mainText = docs[0].text;

    // Smart format
    if (mainText.includes('₹')) {
      const parts = mainText.split('.');
      let response = '';
      parts.forEach(p => {
        const trimmed = p.trim();
        if (trimmed.length > 3) {
          const formatted = trimmed.replace(/([A-Za-z\.\+]+(?:\s[A-Za-z]+)*):/g, '**$1:**');
          response += `- ${formatted}.\n`;
        }
      });
      return `Here's the fee information you asked about:\n\n${response}\n> 💡 **Note:** Additional one-time fees include enrollment (₹3,000), ERP (₹2,500), exam fees (₹1,500–₹3,000/semester), and a refundable security deposit of ₹10,000.\n\nFor the latest fee structure, visit **[jguni.in](https://jguni.in)**.`;
    }
    return this._cleanResponse(mainText) + '\n\nVisit **[jguni.in](https://jguni.in)** for the official fee structure.';
  }

  _formatCoursesResponse(query, docs) {
    const allText = docs.map(d => d.text).join('\n');
    return `JG University offers **53+ courses** across 6 streams. Here's a quick overview:\n\n**🎓 Undergraduate Programs:**\n- B.Tech (CSE, AI-ML, AI-DS, IT, CE) — 4 years\n- BBA / BBA (Hons) — 3 years\n- BCA — 3 years\n- B.Com — 3 years\n- B.Design — 4 years\n- LLB — 3 years\n\n**📚 Postgraduate Programs:**\n- MBA (6 specializations) — 2 years\n- MCA — 2 years\n- M.Sc IT — 2 years\n- M.Com — 2 years\n- LLM — 2 years\n- Ph.D. (Doctoral)\n\n**🔗 Integrated Programs (5 years):**\n- BBA + MBA\n- BCA + MCA\n- B.Sc + M.Sc (IT)\n- BBA + MBA (Aviation, Hospitality & Travel)\n\n**💡 Continuing Education:**\nData Science & AI-ML, Cyber Security, FinTech, Full Stack, Industrial IoT, International Business Analytics.\n\nVisit **[jguni.in](https://jguni.in)** for the full course catalog.`;
  }

  _formatEligibilityResponse(query, docs) {
    const q = query.toLowerCase();
    const allText = docs.map(d => d.text).join('\n');
    return `**Eligibility Criteria at JG University:**\n\n${this._cleanResponse(docs[0].text)}\n\n${docs.length > 1 ? this._cleanResponse(docs[1].text) + '\n\n' : ''}For program-specific requirements, visit **[jguni.in](https://jguni.in)** or contact the admissions office.`;
  }

  _formatPlacementResponse(query, docs) {
    const allText = docs.map(d => d.text).join('\n');
    return `**JG University Placement Highlights:**\n\n📊 **Average Package:** ₹6.5 LPA\n🏆 **Highest Package:** Up to ₹25 LPA\n✅ **Placement Rate:** 70–92% (varies by program)\n\n**Top Companies Recruiting from JG University:**\n\n🖥️ *Tech & IT:* TCS, Amazon, Infosys, Microsoft, Wipro, HCL, Accenture, Capgemini\n💰 *Finance:* Deloitte, PwC, ICICI, HDFC\n🚀 *Special:* ISRO & IBM (internships)\n\nJG University has a dedicated Placement Department with on-campus drives and career counseling. The **Industry Partnership model** minimizes the gap between students and organizations.\n\nVisit **[jguni.in](https://jguni.in)** for the latest placement statistics.`;
  }

  _formatScholarshipResponse(docs) {
    return `**Scholarships at JG University:**\n\n🎓 **Merit-cum-Means Scholarship:**\n- Up to **50% discount** on tuition fees\n- Based on merit and financial need\n\n🏛️ **Government Scholarships Facilitated:**\n- **PM Yashashvi Yojana** — Central government scholarship for deserving students\n- **MYSY** (Mukhyamantri Yuva Swavalamban Yojana) — Gujarat state scholarship for meritorious students\n\nTo apply for scholarships, contact the JG University admissions office or visit **[jguni.in](https://jguni.in)** for eligibility criteria and documentation requirements.`;
  }

  _formatFacilitiesResponse(query, docs) {
    const q = query.toLowerCase();
    if (q.includes('hostel')) {
      return `**Hostel at JG University:**\n\nJG University has hostel facilities available on campus for students requiring accommodation. For specific hostel fee details, availability, and room types, please contact the university admissions office directly at **[jguni.in](https://jguni.in)** or visit the campus at Drive-In Road, Thaltej, Ahmedabad — 380054.`;
    }
    return `**JG University Campus Facilities:**\n\n🔬 **Labs & Tech:**\n- IIoT (Industrial Internet of Things) Lab\n- Cyber Bay (Cybersecurity Lab)\n- Tech-Enabled Advanced Library\n\n🏛️ **Campus Infrastructure:**\n- Wi-Fi Enabled Campus (entire campus)\n- Air-Conditioned Classrooms\n- Multipurpose Auditorium\n- Rooftop Cafeteria\n\n⚽ **Sports & Wellness:**\n- Sports Facility (basketball, volleyball, cricket, football)\n- Fitness Area (gym, yoga spaces)\n- Medical consultation & first-aid support\n\n🚀 **Innovation:**\n- Entrepreneurship Centre\n- Incubation Centre (supporting student startups)\n\n♿ **Accessibility:**\n- Designed for differently-abled individuals\n- 24×7 student & faculty access\n\nFor hostel details, contact **[jguni.in](https://jguni.in)**.`;
  }

  _formatAdmissionResponse(query, docs) {
    return `**How to Apply at JG University:**\n\n**📱 Online Process:**\n1. Visit **[jguni.in](https://jguni.in)**\n2. Click on **"Apply Now"** tab\n3. Complete the registration form\n4. Upload required documents\n5. Submit the application\n\n**🏫 Offline Process:**\nVisit the campus at Drive-In Road, Thaltej, Ahmedabad. Counselors are available to assist you through the admission process.\n\n**📋 Accepted Entrance Exams:**\n- **B.Tech:** JEE Main, GUJCET\n- **MBA:** CMAT, CAT, XMAT, GMAT, XAT, NMAT, MAT, SNAP, GRE, JGET\n- **MCA:** CMAT\n- JG University also conducts its own **JGET** (JG University Entrance Test)\n\n> 📌 Admissions typically open early in the calendar year. Visit jguni.in for current deadlines.`;
  }

  _formatContactResponse(docs) {
    return `**Contact JG University:**\n\n🌐 **Website:** [jguni.in](https://jguni.in)\n\n📍 **Main Campus:**\nASIA Campus, Drive-In Road, Thaltej,\nAhmedabad, Gujarat — 380054\n*(~18 km from Airport, ~25 km from Railway Station)*\n\n🏢 **City Office:**\n7th Floor, Viswanath Northview,\nUniversity Road, Opp. LD College, Ahmedabad\n\n📅 **Office Hours:** Monday to Saturday\n\nFor admissions queries, fill the form on **[jguni.in](https://jguni.in)** or walk in to the campus — counselors are available to help!`;
  }
}

// Export engine instance
window.ragEngine = new RAGEngine(JG_KNOWLEDGE_BASE);
