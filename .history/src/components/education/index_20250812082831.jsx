function Education({ item }) {
  return (
    <div>
      <p>{item.level}</p>
      <p>{item.institution}</p>
      <p>{item.location}</p>
      <p>{item.graduation_date}</p>
    </div>
  );
}

export default Education;
