import { ASSET } from "@/v3/lib/asset";
import { a, ext, h2, h3, p, quick, readTime, slug, AUTHOR, REVIEWER } from "../fde-blog-kit";
/**
 * /blogs/data-science-interview-questions (course-city plan, 9 Dec 2026). Owns "data science interview questions"
 * (2,900 a month, Blogs sheet row 12). Guide: no city in its target terms.
 *
 * Interview-loop sources, all read 9 Dec 2026:
 * - Flipkart: Analytics India Magazine, "Data science hiring process at Flipkart" (published 21 Apr 2022)
 * - Walmart Global Tech: Aced company guide (page updated Dec 2026, data scientist guide Nov 2026; 13 candidate reports)
 * - Goldman Sachs: Aced company guide (updated Nov 2026)
 * - Accenture: Aced company guide (updated Oct 2026)
 * - Generic loop stages and durations: Yale School of the Environment career guide, originally from Aced (28 Apr 2025)
 * - GenAI questions in ML loops: Aced, "Top machine learning interview questions (2026)"
 * - Token rule of thumb: OpenAI Help Center; LLM-as-judge biases: Zheng et al., arXiv 2306.05685
 * None of the Aced pages is India-only; the article says so. Fractal and Tiger Analytics guides (Glassdoor, Interview
 * Query) could not be read today (403 / 429), so no analytics-services firm is described beyond Accenture.
 *
 * Program facts: course-city/course-ds.ts and the program page data (mock interviews, interview calls).
 * Model answers written for this article; the 6-10 FAQ items are the only FAQ schema.
 */
const SLUG = "data-science-interview-questions";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const DS = "/datascience/data-science-and-ai-master-certification-program";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const B = (s) => `/blogs/${s}`;
const AIM_FLIPKART = "https://analyticsindiamag.com/ai-hiring/data-science-hiring-process-at-flipkart/";
const ACED_WALMART = "https://www.aced.io/companies/walmart";
const ACED_GS = "https://www.aced.io/companies/goldman-sachs";
const ACED_ACCENTURE = "https://www.aced.io/companies/accenture";
const YALE_GUIDE = "https://careers.environment.yale.edu/blog/2025/04/28/data-science-interviews-2025-guide/";
const ACED_ML = "https://www.aced.io/blog/top-machine-learning-interview-questions";
const OPENAI_TOKENS = "https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them";
const JUDGE = "https://arxiv.org/abs/2306.05685";
const COVER = `${ASSET}/images/blog/data-science-interview-questions-cover-1200.webp`;
const COVER_ALT = "Data science interview questions for 2027 with model answers: statistics, SQL, Python, machine learning, case studies and GenAI rounds";
/* ---------- helpers ---------- */
const words = (s) => s.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
/** house rule: paragraphs of 40 words or fewer. Packs whole sentences into paragraphs of at most 40 words */
const paras = (s) => {
    const out = [];
    for (const sentence of s.split(/(?<=[.!?”])\s+(?=[A-Z“<(])/)) {
        const last = out[out.length - 1];
        if (last !== undefined && words(last) + words(sentence) <= 40)
            out[out.length - 1] = `${last} ${sentence}`;
        else
            out.push(sentence);
    }
    return out.map((x) => p(x));
};
let count = 0;
/** one numbered interview question: an H3, then its answer (strings become paragraphs) */
const qa = (q, ...body) => {
    count += 1;
    return [h3(`${count}. ${q}`), ...body.flatMap((b) => (typeof b === "string" ? paras(b) : [b]))];
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** a short code sample: one line per argument, indentation kept */
const code = (...lines) => p(`<code>${lines.map((l) => esc(l).replace(/^ +/, (m) => "&nbsp;".repeat(m.length))).join("<br>")}</code>`);
const ul = (...items) => ({ type: "ul", items });
/* ---------- headings (ids are reused by the jump links and fact tiles) ---------- */
const H_LOOPS = "How Do Data Science Interview Loops Run in India?";
const H_STATS = "Statistics and Probability Interview Questions";
const H_SQL = "SQL Interview Questions for Data Scientists";
const H_PY = "Python and Pandas Interview Questions";
const H_ML = "Machine Learning Questions in a Data Science Interview";
const H_CASE = "Case Study and Product Metrics Questions";
const H_GENAI = "GenAI and LLM Questions Data Scientists Get in 2027";
const H_BEH = "Behavioural Questions and How to Answer Them";
const H_PREP = "How to Prepare for Data Science Interview Questions in Four Weeks";
const H_LEVEL = "What Changes for Freshers and Experienced Candidates?";
const H_PROGRAM = "Where Learnbay's Data Science and GenAI Program Fits";
/* ---------- top ---------- */
const top = [
    quick("Data science interview questions in India test six things: statistics and probability, SQL, Python with pandas, machine learning concepts, product and case thinking, and how you work with people. In 2026 many loops also ask how you would use or evaluate an LLM. Below are 70 real questions, grouped by round, each with a short model answer."),
    p("This guide is for analysts, engineers and freshers preparing for data scientist roles at product companies, global capability centres (GCCs) and services firms."),
    p("The answers stay short on purpose: say the core idea in two or three sentences, then let the interviewer pull you deeper."),
    {
        type: "table",
        head: ["Interview round", "What it tests", "Questions here"],
        rows: [
            ["Statistics and probability", "Hypothesis tests, A/B test design, Bayes, sampling", "13"],
            ["SQL", "Joins, window functions, cohorts, data traps", "10"],
            ["Python and pandas", "Core Python, groupby, merges, large files", "10"],
            ["Machine learning concepts", "Model choice, leakage, metrics, explaining models", "11"],
            ["Case study and product metrics", "Root-cause analysis, metric design, experiments", "9"],
            ["GenAI and LLMs", "RAG, embeddings, LLM evaluation, cost, safety", "10"],
            ["Behavioural", "Ownership, conflict, communicating results", "7"],
        ],
        caption: "Quick facts: the seven rounds covered in this guide and how many questions each has.",
    },
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
];
/* ---------- loops ---------- */
const loops = [
    h2(H_LOOPS, "How loops run"),
    p("Expect four to seven stages: a screen, one or two technical rounds on SQL, statistics and ML, a case or take-home, and a behavioural or hiring-manager round. However, the mix shifts with the type of employer."),
    {
        type: "table",
        head: ["Employer type", "Example (source)", "Stages", "What stands out"],
        rows: [
            [
                "Indian product company",
                `Flipkart (${ext(AIM_FLIPKART, "Analytics India Magazine, Apr 2022")})`,
                "Hiring-manager chat, peer phone screen, presentation of past work (experienced hires), hands-on dataset task, data science depth, mathematical modelling depth, culture fit",
                "An ambiguous business problem to frame; in the modelling round the interviewer changes a requirement and you reformulate",
            ],
            [
                "GCC (retail)",
                `Walmart Global Tech (${ext(ACED_WALMART, "Aced, Dec 2026")})`,
                "Recruiter screen, technical screen on SQL and statistics, then 3 to 5 one-hour virtual interviews",
                "A possible 24-hour take-home you then present; SQL, probability, regression and time-series forecasting; 4 to 8 weeks in all",
            ],
            [
                "GCC (bank)",
                `Goldman Sachs (${ext(ACED_GS, "Aced, Nov 2026")})`,
                "15-minute recorded HireVue, 1-hour CoderPad round with 2 easy-to-medium coding questions, then a Superday of 2 or 3 interviews",
                "Statistics, coding and behavioural rounds on one day; about 3 weeks",
            ],
            [
                "Services and consulting",
                `Accenture (${ext(ACED_ACCENTURE, "Aced, Oct 2026")})`,
                "Recruiter screen, 1-hour hiring-manager screen, then 2 or 3 final interviews",
                "SQL, pandas, statistics and experimentation, a deep dive on past projects, and a take-home case presented to a panel; 3 to 4 weeks",
            ],
        ],
        caption: "Public interview guides read 9 Dec 2026. The Aced pages summarise candidate reports on each company's process and are not India-only, so confirm the India loop with your recruiter. The Flipkart description dates from April 2022.",
    },
    p("Three patterns matter for preparation:"),
    ul("<strong>Product companies test framing.</strong> So practise turning a vague goal, such as improving seller retention, into a metric, a dataset and a model you can defend.", "<strong>GCCs screen fundamentals fast.</strong> SQL and statistics screens act as gates, so drill them until the answers come without hesitation.", "<strong>Services firms weigh communication.</strong> The take-home presentation is where offers are won, so lead with the recommendation, not the code."),
    p(`One ${ext(YALE_GUIDE, "Yale career guide (Apr 2025)")} lays out a typical loop: a 30-minute recruiter screen, a 30 to 60 minute technical screen, hour-long SQL, statistics and ML rounds, and a 2 to 5 hour take-home, more common at startups.`),
    {
        type: "skillGapCta",
        title: "Not sure which round would trip you up?",
        text: "A short online test shows where your statistics, SQL, Python and ML skills stand against what data science interviewers check.",
        cta: "Check Your Skill Gap",
        formLocation: "blog_ds_interview_skillgap",
    },
];
/* ---------- statistics and probability ---------- */
const stats = [
    h2(H_STATS, "Statistics"),
    p("Statistics rounds check whether you can design an experiment and read its result without fooling yourself. Expect definitions first, then a scenario."),
    ...qa("What is a p-value, and what does it not tell you?", "It is the probability of seeing data at least as extreme as yours if the null hypothesis were true. However, it is not the probability that the null is true, and it says nothing about the size or business value of an effect."),
    ...qa("Explain Type I and Type II errors with an example.", "A Type I error is a false positive: you ship a feature that does nothing. Its rate is alpha. A Type II error is a false negative: you miss a real lift. Its rate is beta, and power equals 1 minus beta."),
    ...qa("How would you explain a 95% confidence interval to a product manager?", "If we repeated the experiment many times, about 95% of intervals built this way would contain the true value. Strictly, it is not a 95% chance that this one interval holds it, but “the plausible range” is a fair shorthand."),
    ...qa("What does the central limit theorem say, and why does it matter?", "Means of large enough independent samples are roughly normally distributed, whatever the shape of the underlying data, as long as its variance is finite. That is why t-tests and confidence intervals still work on skewed metrics such as order value."),
    ...qa("When would you use a t-test, a chi-square test or a Mann-Whitney U test?", ul("<strong>t-test:</strong> compare the means of a continuous metric, such as average basket size, between two groups.", "<strong>Chi-square test:</strong> compare proportions or counts across categories, such as conversion rate by variant.", "<strong>Mann-Whitney U:</strong> compare two groups when data is heavily skewed or ordinal and you prefer not to assume normality.")),
    ...qa("A test is 99% sensitive with a 5% false positive rate, and 1% of people have the disease. If someone tests positive, what is the chance they have it?", "By Bayes' theorem: (0.99 × 0.01) / (0.99 × 0.01 + 0.05 × 0.99) = 0.0099 / 0.0594, about 16.7%. So with a rare condition, most positives are false positives. Interviewers want that base-rate reasoning, not only the number."),
    ...qa("What is the probability of at least one six in four rolls of a fair die?", "Use the complement: 1 - (5/6)<sup>4</sup> = 1 - 625/1296, about 0.518. Questions that say “at least one” are almost always easier through the complement."),
    ...qa("Explain the difference between correlation and causation with an example.", "Cities with more food-delivery orders also show more late-night cab bookings, yet neither causes the other: both follow population and urban lifestyle. So showing causation needs a randomised experiment or a quasi-experimental design such as difference-in-differences."),
    ...qa("What is Simpson's paradox?", "A trend that holds in every subgroup reverses when the groups are combined, because group sizes differ. A new checkout can convert better on both Android and iOS yet worse overall if most of its traffic came from the weaker platform. So segment before concluding."),
    ...qa("How do you calculate the sample size for an A/B test?", "Fix alpha (often 0.05), power (often 0.8), the metric's variance and the smallest effect worth detecting. Then Lehr's rule gives roughly n = 16σ²/δ² per group, where δ is that minimum effect. In practice, halving δ quadruples the sample you need."),
    ...qa("What is the multiple testing problem, and how do you handle it?", "Run 20 independent tests at alpha 0.05 where no real effect exists, and you expect about one false positive by chance. Use a Bonferroni correction (divide alpha by the number of tests) when tests are few, or Benjamini-Hochberg to control the false discovery rate when there are many."),
    ...qa("An A/B test shows a lift in week one that fades by week three. What happened?", "Probably a novelty effect: users click on anything new. So plot the lift by days since first exposure and by cohort, run the test longer and judge on the stable period. A primacy effect does the reverse, starting slow as users adjust."),
    ...qa("What is CUPED, and why do product companies use it?", "CUPED (Controlled-experiment Using Pre-Experiment Data) adjusts each user's metric with a covariate from before the test, usually the same metric. Removing that explained variance narrows confidence intervals, so experiments reach a clear answer with fewer users or days."),
];
/* ---------- SQL ---------- */
const sql = [
    h2(H_SQL, "SQL"),
    p("SQL rounds use one or two tables and ask you to explain your logic as you write. The examples use orders(order_id, user_id, order_date, amount, city) and users(user_id, signup_date), in PostgreSQL syntax."),
    ...qa("What is the difference between WHERE and HAVING?", "WHERE filters rows before grouping; HAVING filters groups after aggregation, so only HAVING can test an aggregate such as COUNT(*).", code("SELECT city, COUNT(*) AS orders", "FROM orders", "WHERE amount > 0", "GROUP BY city", "HAVING COUNT(*) > 100;")),
    ...qa("Find the second-highest order amount.", code("SELECT MAX(amount) FROM orders", "WHERE amount < (SELECT MAX(amount) FROM orders);"), "However, a DENSE_RANK() version generalises to the Nth value and handles ties cleanly, which is the follow-up most interviewers ask."),
    ...qa("What is the difference between ROW_NUMBER, RANK and DENSE_RANK?", "On the values 100, 100, 90: ROW_NUMBER gives 1, 2, 3; RANK gives 1, 1, 3, leaving a gap; DENSE_RANK gives 1, 1, 2. Use ROW_NUMBER to deduplicate and DENSE_RANK for the top N distinct values."),
    ...qa("Return each user's most recent order.", code("WITH r AS (", "  SELECT *, ROW_NUMBER() OVER (", "    PARTITION BY user_id ORDER BY order_date DESC) AS rn", "  FROM orders)", "SELECT * FROM r WHERE rn = 1;")),
    ...qa("Compute a 7-day rolling average of daily revenue.", code("SELECT d, AVG(rev) OVER (", "  ORDER BY d ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rev_7d", "FROM daily_revenue;"), "ROWS assumes one row per day. Fill missing dates first, or a gap quietly stretches the window beyond seven days."),
    ...qa("Find users who signed up but never ordered.", code("SELECT u.user_id", "FROM users u", "LEFT JOIN orders o ON o.user_id = u.user_id", "WHERE o.user_id IS NULL;"), "NOT EXISTS works too. Avoid NOT IN when the subquery can return a NULL, because the whole condition then matches no rows."),
    ...qa("What is the difference between COUNT(*), COUNT(col) and COUNT(DISTINCT col)?", "COUNT(*) counts rows, COUNT(col) counts non-null values of that column and COUNT(DISTINCT col) counts unique non-null values. A gap between the first two is a quick check for missing data."),
    ...qa("Calculate month-one retention for each signup cohort.", code("SELECT DATE_TRUNC('month', u.signup_date) AS cohort,", "  COUNT(DISTINCT o.user_id) * 1.0 / COUNT(DISTINCT u.user_id) AS m1_retention", "FROM users u", "LEFT JOIN orders o ON o.user_id = u.user_id", "  AND o.order_date >= u.signup_date + INTERVAL '30 days'", "  AND o.order_date < u.signup_date + INTERVAL '60 days'", "GROUP BY 1;"), "First agree the definition of retention, before writing the query; interviewers watch for that question. Also, multiplying by 1.0 avoids integer division."),
    ...qa("UNION or UNION ALL: which would you use?", "UNION removes duplicate rows and pays for a sort or hash to do it; UNION ALL keeps every row and is faster. Default to UNION ALL unless you need the deduplication."),
    ...qa("A query joining orders to payments suddenly doubles revenue. Why?", "A fan-out: the join key is not unique on one side, for example an order with two payment attempts. So compare row counts before and after the join, and aggregate payments to one row per order before joining."),
];
/* ---------- Python and pandas ---------- */
const python = [
    h2(H_PY, "Python and pandas"),
    p("Python rounds mix language basics with pandas tasks on a small dataset. Clean, readable code beats clever one-liners, so name things well and talk through edge cases."),
    ...qa("What is the difference between a list and a tuple, and when does it matter?", "Lists are mutable and tuples are not. So tuples of hashable items can be dictionary keys or set members, and they signal a fixed record, such as a (latitude, longitude) pair."),
    ...qa("What goes wrong with def add(x, items=[])?", "The default list is created once, when the function is defined, so every call shares it and it keeps growing. Instead, use <code>items=None</code> and create a new list inside the function."),
    ...qa("What is the difference between groupby().agg() and groupby().transform()?", "agg returns one row per group; transform returns a result aligned to the original rows. Use transform to add a group-level column, such as each order's share of its user's spend:", code('df["share"] = df.amount / df.groupby("user_id").amount.transform("sum")')),
    ...qa("loc or iloc: what is the difference?", "loc selects by label (index values and column names), and its slices include the end label. iloc selects by integer position, and its slices exclude the end, as in plain Python. Mixing them up causes off-by-one bugs."),
    ...qa("How do you handle missing values in a DataFrame?", "First find out why they are missing, starting with <code>df.isna().mean()</code>. Then drop, impute (median, group median or a model) or add an is_missing flag, since missingness can itself predict the target. Fit any imputation on training data only."),
    ...qa("Why is df.apply slow, and what do you use instead?", "apply calls a Python function row by row. Instead, prefer vectorised arithmetic such as <code>df.a * df.b</code>, <code>np.where</code> or <code>np.select</code> for conditions, and the .str and .dt accessors, which run in optimised compiled code."),
    ...qa("How do you merge two DataFrames and find the rows that did not match?", code('m = a.merge(b, on="user_id", how="left", indicator=True, validate="many_to_one")', 'unmatched = m[m["_merge"] == "left_only"]'), "Also, the validate argument raises an error if the right table has duplicate keys, catching a fan-out before it corrupts your numbers."),
    ...qa("What does SettingWithCopyWarning mean?", "You may be writing to a copy of a slice, so the change might never reach the original DataFrame. Assign with <code>df.loc[mask, \"col\"] = value</code>, or call .copy() when you want a separate frame. Under copy-on-write, chained assignment never updates the original."),
    ...qa("Write a function that returns the k most frequent words in a text.", code("from collections import Counter", "", "def top_k(text, k):", "    return Counter(text.lower().split()).most_common(k)"), "Counting is linear in the number of words, and picking k uses a heap. Then mention punctuation, stop words and tokenisation as follow-ups before the interviewer does."),
    ...qa("How would you process a 20 GB CSV on a laptop with 16 GB of RAM?", "Read it in chunks with <code>pd.read_csv(..., chunksize=...)</code> and aggregate as you go, load only the needed columns with compact dtypes, or use a columnar engine such as Polars, DuckDB or PySpark. Also, converting once to Parquet speeds every later read."),
];
/* ---------- ML concepts ---------- */
const ml = [
    h2(H_ML, "ML concepts"),
    p(`Data science loops test applied judgement more than derivations: which model, which metric, and what can go wrong. For algorithm internals, deep learning and ML system design, see our companion guide to ${a(B("machine-learning-interview-questions"), "machine learning interview questions")}.`),
    ...qa("How do you interpret a logistic regression coefficient?", "It is the change in log-odds for a one-unit rise in that feature, holding the others fixed. Then exponentiate it for an odds ratio: a coefficient of 0.4 multiplies the odds by about 1.49."),
    ...qa("How do you handle a heavily imbalanced dataset, such as 1% fraud?", ul("Judge with precision, recall and PR-AUC, not accuracy: predicting “not fraud” every time already scores 99%.", "Use class weights, or resample (undersampling, SMOTE) on the training set only.", "Set the decision threshold from the cost of a missed fraud against the cost of blocking a genuine customer.")),
    ...qa("Random forest or gradient boosting (XGBoost, LightGBM): which would you choose?", "A random forest averages deep trees grown in parallel on bootstrap samples; it cuts variance and needs little tuning. Gradient boosting adds shallow trees one after another, each correcting earlier errors. It usually wins on tabular accuracy but needs tuning and early stopping."),
    ...qa("What is data leakage? Give an example.", "Leakage is information that will not exist at prediction time slipping into training. Examples: a “days past due” field that is filled only after a loan defaults, or scaling with statistics from the full dataset before splitting. As a result, leaky models shine offline and fail live."),
    ...qa("How do you validate a model on time-series data?", "Never shuffle. Instead, train on the past and validate on a later period with a rolling or expanding window, such as scikit-learn's TimeSeriesSplit. Build lag and rolling features only from data available before each prediction date."),
    ...qa("Which metric would you choose for a churn model, and why?", "It depends on the action. If the retention team can call only 500 customers a week, precision among the top 500 scores matters more than overall AUC. So tie the metric to team capacity and the cost of each outreach."),
    ...qa("How do you explain a model's predictions to a business stakeholder?", "Globally, permutation importance or mean absolute SHAP values show which features drive the model. Locally, SHAP values for one prediction show why this customer scored high. Then add the caveats: importance is not causation, and correlated features split the credit."),
    ...qa("How do you choose k in k-means?", "Plot within-cluster sum of squares against k and look for the elbow, check silhouette scores, and ask whether the segments are distinct enough for the business to act on. Scale features first and use k-means++ initialisation."),
    ...qa("When would you use PCA, and what are its downsides?", "Use it to compress many correlated features, speed up training or plot data in two dimensions. Standardise first, because PCA follows variance. Its components are hard to explain to stakeholders, and it captures only linear structure."),
    ...qa("A model scores well offline but poorly in production. What do you check?", ul("<strong>Training-serving skew:</strong> are features computed the same way live as in training?", "<strong>Leakage</strong> that inflated the offline score.", "<strong>Drift:</strong> compare live input distributions with training, for example with the population stability index.", "<strong>Pipeline faults:</strong> nulls, units, time zones and stale features.")),
    ...qa("How do you decide whether a model is worth deploying?", "Compare it with the current baseline, often a simple rule, on a business metric as well as a model metric. Confirm with an A/B test or a shadow run, then weigh latency, maintenance cost and risk against the gain."),
];
/* ---------- case study and product metrics ---------- */
const cases = [
    h2(H_CASE, "Case studies"),
    p("Case rounds test structure. State assumptions aloud, break the problem into parts, and end with a recommendation and how you would check it. There is rarely one right answer."),
    ...qa("Daily orders on a food delivery app dropped 8% yesterday. How do you investigate?", {
        type: "ol",
        items: [
            "Confirm the drop is real: tracking changes, a delayed data pipeline, a holiday or a big cricket match.",
            "Segment it: city, platform, app version, new versus returning users, restaurant availability.",
            "Walk the funnel: sessions, menu views, add to cart, payment success.",
            "Check recent releases, outages and competitor offers, then size each cause and propose a fix.",
        ],
    }),
    ...qa("How would you define success metrics for a new one-tap reorder feature?", "Pick a primary metric tied to value, such as repeat orders per user. Then add supporting metrics like adoption and time to checkout, and guardrails such as order value, cancellations and support contacts. Then propose a user-level A/B test."),
    ...qa("What is a guardrail metric?", "A metric you are not trying to move but must not harm, such as crash rate, latency, refunds or unsubscribes. So a test that lifts conversion while breaking a guardrail usually does not ship."),
    ...qa("Estimate how many two-wheelers are sold in India each year.", "Guesstimates test structure, not the final number. Go top-down (households, the share that own a two-wheeler, the replacement cycle, plus first-time buyers) and check it bottom-up (dealers times monthly sales). Finally, state each assumption and say which one moves the answer most."),
    ...qa("You cannot randomise a surge-pricing test by user. Why, and what do you do instead?", "Riders and drivers share one marketplace, so treating some riders changes supply for the control group. So this interference breaks the usual test assumptions. Instead, randomise by city or by time slot (a switchback test) and accept wider confidence intervals."),
    ...qa("A new recommendation widget raised clicks but not orders. What do you conclude?", "Clicks are a proxy, and the widget may simply pull attention from other paths. Check orders, revenue and conversion per user across the whole session, not only on the widget. If the real outcome is flat, do not ship on clicks."),
    ...qa("How would you build a credit score for first-time borrowers with no credit history?", "Use consented alternative data: bank-statement cash flows, UPI transaction patterns, bill payments and employment. Start with an interpretable model, such as logistic regression on binned features, since lenders must explain decisions. Then validate by loan vintage and monitor defaults by segment."),
    ...qa("When do you use a simple rule instead of a machine learning model?", "Start with a rule-based baseline and build a model only if the expected gain beats the cost of data, building and upkeep. In practice, a rule shipped this week often captures most of the value a model would deliver months later."),
    ...qa("How would you forecast daily demand for a quick-commerce dark store?", "Begin with seasonal-naive and moving-average baselines, then try gradient boosting with day of week, holidays, weather, promotions and local events. Forecast per item and store, measure weighted error (WAPE), and weigh stockout cost against waste."),
    {
        type: "demoCta",
        title: "Want to practise these rounds with a mentor?",
        text: "Book a live demo of Learnbay's Data Science and GenAI Program to see how statistics, SQL, ML and GenAI are taught, and how the 1:1 mock interviews run.",
        points: ["Live, mentor-led classes", "1:1 mock interviews", "8 to 15 live industry projects"],
        cta: "Book a Live Demo",
        formLocation: "blog_ds_interview_demo",
    },
];
/* ---------- GenAI and LLMs ---------- */
const genai = [
    h2(H_GENAI, "GenAI and LLMs"),
    p(`Yes, GenAI now features in data science loops. One 2026 interview guide notes that GenAI and LLM questions now sit alongside classic ML theory (${ext(ACED_ML, "Aced, 2026")}). So expect applied questions about using, evaluating and costing LLM features.`),
    ...qa("How does a large language model generate text?", "It predicts a probability distribution over its vocabulary for the next token, given every earlier token, then picks one, appends it and repeats. The transformer's self-attention lets each step weigh all earlier tokens. Finally, decoding settings decide how each token is picked."),
    ...qa("What do temperature and top-p control?", "Temperature scales the logits before the softmax: low values make output close to deterministic, high values more varied. Top-p (nucleus) sampling draws only from the smallest set of tokens whose probabilities add up to p. So keep both low for extraction tasks."),
    ...qa("What is RAG, and when would you use it instead of fine-tuning?", "Retrieval-augmented generation fetches relevant documents at query time and passes them to the model as context. Use it when answers depend on private or changing data and need citations. Fine-tune instead for a consistent format, tone or narrow skill."),
    ...qa("What are embeddings, and how do you compare them?", "Embeddings are dense vectors in which similar meanings sit close together, usually compared with cosine similarity. Data scientists use them for semantic search, deduplication, clustering support tickets and as features in classic models."),
    ...qa("How would you evaluate an LLM feature that summarises customer complaints?", ul("Build a test set of real complaints with reference summaries or a scoring rubric.", "Score factual consistency with the source, coverage of the key issues and format.", "Scale with an LLM judge, calibrated against human ratings on a sample.", "Track cost and latency, then A/B test the feature on agent handling time.")),
    ...qa("What are the weaknesses of LLM-as-a-judge?", `Judges show position, verbosity and self-enhancement biases, and reason imperfectly (${ext(JUDGE, "Zheng et al., arXiv, Jun 2023")}). Mitigate with clear rubrics, swapped answer order, a judge from a different model family, and regular checks against human labels.`),
    ...qa("How would you reduce hallucinations in a RAG system?", "Fix retrieval first: chunk along document structure, combine keyword and vector search, and re-rank. Then instruct the model to answer only from the context, cite it and say when it does not know. Measure faithfulness on a fixed test set."),
    ...qa("You must sort 50,000 support tickets into 12 categories. LLM or classic model?", "With few labels, an LLM with a few examples in the prompt gets you started quickly. With thousands of labels, logistic regression on embeddings or a small fine-tuned model is often cheaper, faster and as accurate. So a common path is LLM labels, human spot-checks, then a small model."),
    ...qa("How would you estimate the monthly cost of an LLM feature?", `Cost = requests × (input tokens × input price + output tokens × output price). One token is about four characters, or three-quarters of an English word (${ext(OPENAI_TOKENS, "OpenAI, Dec 2026")}), so a 600-word prompt is roughly 800 tokens. Then add retries and evaluation runs.`),
    ...qa("What is prompt injection, and why should a data scientist care?", "It is text in user input or a retrieved document that tries to override the system's instructions. It matters whenever an LLM reads untrusted text or can call tools. So defend with least-privilege tool access, output checks and human approval for risky actions."),
];
/* ---------- behavioural ---------- */
const behavioural = [
    h2(H_BEH, "Behavioural"),
    p("Behavioural rounds decide close calls. Prepare five or six true stories you can reshape for different questions, each with a clear problem, your action and a measured result."),
    ...qa("Tell me about a project you are proud of.", "Use the STAR structure but lead with impact: the problem, your role, the key decision and the measured result. Choose a project where you can defend every choice, because follow-ups go deep. Talk for two minutes, then let them probe."),
    ...qa("Tell me about a time your analysis was wrong.", "Show ownership: what you missed (say, a duplicated join), how you caught it, how you told stakeholders and what check you added afterwards. In short, the interviewer is testing honesty and process, not perfection."),
    ...qa("How do you explain a technical result to a non-technical stakeholder?", "Start with the decision and the one number that matters, then how sure you are, then the main caveat. Share the method only if asked. A sentence like “the new flow lifts conversion, we are fairly confident, ship it” beats a slide of p-values."),
    ...qa("Describe a time you disagreed with a manager or product owner.", "Choose a disagreement about data or approach, not personality. Then show that you brought evidence, listened, agreed a test or decision rule, and committed to the outcome even when it went the other way."),
    ...qa("How do you prioritise when three teams want analysis this week?", "Ask what decision each request feeds and when, estimate the effort, and rank by impact over effort. Agree the order openly with your manager and stakeholders, and offer a quick directional answer where a full study is not needed."),
    ...qa("Why do you want to move into data science?", "Link a real experience to data work, show what you have already built to test the interest, and connect it to this company's problems. Also avoid making salary or hype the main reason."),
    ...qa("Do you have any questions for us?", "Always say yes. Then ask how the team measures impact, what the data stack and data quality are like, how models reach production, and what a strong first 90 days looks like."),
];
/* ---------- preparation ---------- */
const prep = [
    h2(H_PREP, "How to prepare"),
    p("Four focused weeks are enough to sharpen fundamentals you already have. Spend about two-thirds of the time solving problems out loud and the rest on stories and mock rounds."),
    {
        type: "table",
        head: ["Week", "Focus", "Daily practice"],
        rows: [
            ["1", "Statistics and A/B testing", "Two probability problems and one experiment design, explained aloud"],
            ["2", "SQL and pandas", "Three SQL problems with window functions and one pandas cleaning task"],
            ["3", "ML concepts and a case", "Walk through one past project end to end, plus one product case"],
            ["4", "GenAI, behavioural and mocks", "One LLM evaluation question, two STAR stories and a timed mock round"],
        ],
        caption: "A four-week plan for candidates who already know the basics. Freshers should allow longer.",
    },
    p(`Your projects carry the deep-dive questions, so pick two you can defend line by line. Our guide to ${a(B("data-science-projects"), "data science projects")} lists datasets and build ideas by level, and the ${a(B("data-science-roadmap-beginner-to-specialist"), "data science roadmap")} shows what to learn first.`),
];
const level = [
    h2(H_LEVEL, "Freshers vs experienced"),
    p("Freshers get more fundamentals and coding; experienced candidates get more depth on past projects, ambiguity and influence. The questions overlap, but the bar for each answer rises."),
    {
        type: "table",
        head: ["Candidate", "Emphasis", "What wins"],
        rows: [
            ["Fresher or career switcher", "Statistics, SQL, Python, ML basics, one project", "Clean fundamentals and a project you built yourself"],
            ["2 to 5 years", "Case studies, experiment design, model choices in past work", "Measured business impact and clear trade-offs"],
            ["Senior or lead", "Problem framing, stakeholder influence, ML in production", "Judgement: what you chose not to build, and why"],
        ],
    },
    p(`If you are weighing analytics roles too, our comparison of ${a(B("data-science-vs-data-analytics"), "data science and data analytics")} sets out how the two jobs, and their interviews, differ. Also, for pay by experience, see the ${a(B("data-scientist-salary-in-india"), "data scientist salary guide")}.`),
];
/* ---------- program ---------- */
const program = [
    h2(H_PROGRAM, "Learnbay program"),
    p(`Need structured practice rather than a list? Consider Learnbay's ${a(DS, "Data Science and GenAI Program")}. It covers each round in this guide: statistics and machine learning, Python, SQL and MongoDB, LLMs and RAG, and agents.`),
    p("So what does it add to solo practice? In short, people who check your answers, and projects you can defend in a deep-dive round."),
    {
        type: "table",
        head: ["What interviews need", "Solo practice with this guide", "Learnbay: Data Science and GenAI Program"],
        rows: [
            ["Teaching", "Self-paced reading and videos", "9 months of live, mentor-led classes online, with hybrid project sessions; 25 seats per batch"],
            ["Interview stories", "Projects you build alone", "8 to 15 live industry projects and 2 to 3 capstones, with a dedicated project mentor"],
            ["Startup problems", "Rare", "AI Co-Lab problem statements from 30+ AI startups"],
            ["Mock interviews", "Peers, if you can find them", "1:1 mock interviews"],
            ["Placement support", "Your own applications", "Resume build-up, mock interviews and interview calls from 350+ hiring partners (Career Services Pro needs a 70% score in course tasks and projects)"],
            ["Certificates", "None", "Course completion certificate and a capstone project certificate"],
            ["Fee and access", "No course fee", "₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months; 3-year Flexi Pass"],
        ],
        caption: "Program facts from the program page and Learnbay's data science course pages, read 10 Dec 2026. The solo column describes preparing alone, not a named provider.",
    },
    p("Learnbay has trained 35,000+ learners since 2015, rated 4.7 on Google, with 350+ hiring partners and 25 seats per batch. Learners also report a 129%* average salary hike. *Self-reported by learners; indicative, not a guarantee."),
    p("Who should skip it? If you already work with data and only need drills, the 70 questions and four-week plan above are enough. However, the program fits switchers who need projects, mock interviews and placement support together."),
    p(`To compare it with other options first, read our review of the ${a(B("best-data-science-course-in-india"), "best data science courses in India")}, the breakdown of ${a(B("data-science-course-fees-in-india"), "data science course fees")}, or the ${a(DS_HUB, "data science course in India")} page for city details.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Want the exact fee and EMI for your profile?",
        text: "The Data Science and GenAI Program is ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. A counsellor shares the full breakdown on a short call.",
        points: ["No-cost EMI", "Full fee breakdown", "Total with GST"],
        cta: "Get My EMI Plan",
        formLocation: "blog_ds_interview_emi",
    },
];
/* ---------- FAQ (the only FAQ schema: exactly these visible questions) ---------- */
const FAQ = [
    {
        q: "How many rounds are there in a data science interview in India?",
        a: "Usually four to seven stages. The public guides we read describe a screen, one or two technical rounds on SQL, statistics and ML, a case or take-home, and a behavioural or hiring-manager round, often over three to eight weeks.",
    },
    {
        q: "Is SQL asked in every data science interview?",
        a: "Almost always. SQL is the most common screening skill: joins, aggregations, window functions and cohort queries on one or two tables. Even ML-heavy roles use it to check that you can pull and sanity-check your own data.",
    },
    {
        q: "What questions are asked to data science freshers?",
        a: "Mostly fundamentals: p-values and hypothesis tests, basic probability, SQL joins and GROUP BY, pandas cleaning, how common models work, and one project explained end to end. Also expect a simple case question and two or three behavioural questions.",
    },
    {
        q: "Are data science interviews hard?",
        a: "They are broad rather than deep. Each round is manageable alone, but switching between statistics, SQL, code, product sense and stories in one loop is the real challenge. So steady practice on all seven areas beats cramming one.",
    },
    {
        q: "Do data science interviews include DSA or coding puzzles?",
        a: "Some do. Goldman Sachs's published loop includes easy-to-medium data structure questions. Many analytics-leaning roles instead test Python and pandas on a dataset. So check the job description and ask the recruiter which format to expect.",
    },
    {
        q: "Are GenAI and LLM questions asked in data science interviews in 2027?",
        a: "Increasingly, yes. Expect applied questions: when to use RAG, how to evaluate LLM output, how embeddings work, and what an LLM feature would cost. However, deep model-training questions are rarer outside ML engineering roles.",
    },
    {
        q: "How long does it take to prepare for a data science interview?",
        a: "About four weeks if your fundamentals are in place, following a plan like the one above. Freshers and career switchers should allow two to three months, including time to build at least one project they can defend in depth.",
    },
    {
        q: "How is a data scientist interview different from a data analyst interview?",
        a: "Analyst loops focus on SQL, dashboards, metrics and business cases. Data scientist loops also add statistics depth, experiment design, machine learning and coding, and increasingly GenAI questions.",
    },
];
/* ---------- more guides panel ---------- */
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Data science guides",
            items: [
                { label: "Data Science Projects", href: B("data-science-projects") },
                { label: "Data Scientist Salary in India", href: B("data-scientist-salary-in-india") },
                { label: "Data Science Course Fees", href: B("data-science-course-fees-in-india") },
                { label: "Data Science Roadmap", href: B("data-science-roadmap-beginner-to-specialist") },
                { label: "Data Science vs Data Analytics", href: B("data-science-vs-data-analytics") },
                { label: "Best Data Science Courses in India", href: B("best-data-science-course-in-india") },
            ],
        },
        {
            title: "Machine learning guides",
            items: [
                { label: "Machine Learning Interview Questions", href: B("machine-learning-interview-questions") },
                { label: "Machine Learning Projects", href: B("machine-learning-projects") },
                { label: "Machine Learning Roadmap", href: B("machine-learning-roadmap") },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Data Science and GenAI Program", href: DS },
                { label: "Data Science and AI Master Program", href: "/datascience/data-science-and-ai-master-certification-program" },
                { label: "GenAI and ML for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
                { label: "Data Science Course in India", href: DS_HUB },
            ],
        },
    ],
};
/* ---------- the article ---------- */
const body = [...top, ...loops, ...stats, ...sql, ...python, ...ml, ...cases, ...genai, ...behavioural, ...prep, ...level, ...program, panel];
const N = count;
if (N !== 70)
    throw new Error(`data-science-interview-questions: expected 70 questions, found ${N}`);
export const article = {
    slug: SLUG,
    layout: "v2",
    // 54 characters
    title: `${N} Data Science Interview Questions and Answers (2027)`,
    // 152 characters
    description: `${N} data science interview questions with model answers: statistics, SQL, Python, ML, product cases, GenAI, and how Indian interview loops run.`,
    canonical: URL,
    ogImage: COVER,
    keywords: "data science interview questions, data science interview questions and answers, data scientist interview questions, data science interview questions for freshers, sql interview questions for data scientists, statistics interview questions",
    h1: `Data Science Interview Questions: ${N} Real Questions With Model Answers`,
    h1Highlight: `${N} Real Questions`,
    eyebrow: "Interview prep · 2027",
    category: "Data science careers",
    standfirst: "Seventy questions from real loops, grouped by round, each with a short answer you can say aloud, plus how product companies, GCCs and services firms in India run their data science interviews.",
    caption: null,
    facts: [
        { value: String(N), label: "questions with model answers" },
        { value: "7", label: "interview rounds covered", href: `#${slug(H_STATS)}` },
        { value: "4-7", label: "stages in the loops we reviewed", href: `#${slug(H_LOOPS)}` },
        { value: "10", label: "GenAI and LLM questions for 2027", href: `#${slug(H_GENAI)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-24T00:00:00+05:30",
    modified: "2026-12-24T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · Live online · Completion and capstone certificates · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: DS,
    },
    bodyProgramLinks: [{ href: DS, count: 1 }],
    finalCta: {
        title: "Rehearse the real thing before the real thing",
        text: "Tell a counsellor the role you are interviewing for. You will hear how the program's projects and 1:1 mock interviews map to that loop.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Data Science Interview Questions",
    disclosure: "Learnbay publishes this guide. Model answers were written for this article and checked by our reviewer; interview-loop descriptions come from the public guides cited in the table.",
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "How loops run", href: `#${slug(H_LOOPS)}` },
        { label: "SQL", href: `#${slug(H_SQL)}` },
        { label: "GenAI questions", href: `#${slug(H_GENAI)}` },
        { label: "Prep plan", href: `#${slug(H_PREP)}` },
    ],
    itemList: null,
    liveLdTypes: [],
    related: ["data-science-roadmap-beginner-to-specialist", "best-data-science-course-in-india", "will-ai-replace-data-scientists"],
    next: null,
    blocks: body,
    leads: {
        program: "Data Science and GenAI Program",
        compared: 1,
        heroTitle: "Preparing for data science interviews?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_interview_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
            title: "Get your data science salary band & course ROI",
        },
    },
    faq: { heading: "Data Science Interview Questions: FAQs", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
