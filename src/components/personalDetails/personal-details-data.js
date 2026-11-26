// Set to false to hide personal details (e.g. for private-sector or
// international applications, where they are usually left off).
export const showPersonalDetails = true;

const BIRTH_DATE = new Date(2001, 3, 4); // 4 April 2001 (months are 0-based)

// Age in whole years, so it never goes out of date.
function ageOn(today) {
  let age = today.getFullYear() - BIRTH_DATE.getFullYear();
  const hadBirthday =
    today.getMonth() > BIRTH_DATE.getMonth() ||
    (today.getMonth() === BIRTH_DATE.getMonth() &&
      today.getDate() >= BIRTH_DATE.getDate());
  return hadBirthday ? age : age - 1;
}

const personalDetailsData = [
  { label: "Date of birth", value: "4 April 2001" },
  { label: "Age", value: `${ageOn(new Date())} years` },
  { label: "Place of birth", value: "Morogoro, Tanzania" },
  { label: "Gender", value: "Male" },
  { label: "Nationality", value: "Tanzanian" },
];

export default personalDetailsData;
