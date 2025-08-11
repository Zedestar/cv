function DynamicList({ length }) {
  const items = Array.from({ length: length }, (_, index) => index + 1);
  return <ul></ul>;
}

export default DynamicList;
