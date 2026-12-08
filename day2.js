// Week 5, Day 2: Student Records (objects in practice)
const show = (title, value) => {
    console.log(title, value);
    if (typeof document === "undefined") return;
    const item = document.createElement("li");
    const heading = document.createElement("h2");
    const output = document.createElement("pre");
    heading.textContent = title;
    output.textContent = typeof value === "string" ? value : JSON.stringify(value, null, 2);
    item.append(heading, output);
    document.querySelector("#answers").append(item);
};

// Part 1: single object
// 1. Profile
const profile = {
    name: "ZANINKA Neema",
    age: 22,
    city: "Kigali",
    skills: ["HTML", "CSS", "JavaScript"],
    social: { github: "https://github.com/Neema2023", linkedin: "www.linkedin.com/in/neema2023" },
    introduce() {
        return `Hi, I am ${this.name} from ${this.city}. I know ${this.skills.join(", ")}.`;
    },
};
show("1. introduce()", profile.introduce());

// 2. Add, update, delete
profile.phone = "0788000000";
profile.age = 23;
delete profile.social.linkedin;
show("2. After add, update and delete", profile);

// 3. Every key and value
show("3. Object.entries", Object.entries(profile)
    .map(([key, value]) => `${key}: ${typeof value === "function" ? "[method]" : JSON.stringify(value)}`)
    .join("\n"));

// 4. Variable key
const field = "city";
show("4. profile[field]", profile[field]);

// Part 2: array of objects
const cohort = [
    { id: 1, name: "Aline", scores: { html: 90, css: 85, js: 70 }, city: "Kigali" },
    { id: 2, name: "Eric", scores: { html: 70, css: 60, js: 88 }, city: "Huye" },
    { id: 3, name: "Grace", scores: { html: 95, css: 92, js: 94 }, city: "Kigali" },
    { id: 4, name: "Jean", scores: { html: 55, css: 65, js: 50 }, city: "Musanze" },
];

// 5. Average score, 2 decimals
const getAverage = (student) => {
    const values = Object.values(student.scores);
    return Number((values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(2));
};
show("5. Aline's average", getAverage(cohort[0]));

// 6. New array with averages
const withAverage = cohort.map((s) => ({...s, average: getAverage(s) }));
show("6. With average", withAverage);
show("6. Does the original have an average?", Object.hasOwn(cohort[0], "average"));

// 7. Top student
const topStudent = withAverage.reduce((best, s) => (s.average > best.average ? s : best));
show("7. Top student", `${topStudent.name} (${topStudent.average})`);

// 8. Group by city
const byCity = cohort.reduce((groups, s) => {
    groups[s.city] = [...(groups[s.city] ? groups[s.city] : []), s.name];
    return groups;
}, {});
show("8. Students by city", byCity);

// 9. id to name lookup
show("9. Lookup", Object.fromEntries(cohort.map((s) => [s.id, s.name])));

// Part 3: references
// 10. The reference bug
const sameStudent = cohort[0];
sameStudent.city = "Musanze";
show("10. Original city changed too", cohort[0].city);
cohort[0].city = "Kigali"; // restore

// 11. Spread fixes the top level, but scores is still shared
const shallow = {...cohort[0] };
shallow.city = "Huye";
shallow.scores.js = 100;
show("11. Original after spread copy", { city: cohort[0].city, js: cohort[0].scores.js });
cohort[0].scores.js = 70; // restore

// 12. Deep copy
const deep = structuredClone(cohort[0]);
deep.scores.js = 100;
show("12. Original after structuredClone", { originalJs: cohort[0].scores.js, copyJs: deep.scores.js });

// 13. Update without mutating
const updateScore = (student, subject, value) => ({
    ...student,
    scores: {...student.scores, [subject]: value },
});
const updated = updateScore(cohort[3], "js", 75);
show("13. updateScore", { original: cohort[3].scores.js, updated: updated.scores.js });