import personalDetailsData, {
  showPersonalDetails,
} from "./personal-details-data";

function PersonalDetails() {
  if (!showPersonalDetails) return null;
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-0.5 text-sm text-gray-700">
      {personalDetailsData.map((item) => (
        <span key={item.label}>
          <span className="font-semibold">{item.label}:</span> {item.value}
        </span>
      ))}
    </p>
  );
}

export default PersonalDetails;
