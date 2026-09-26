const NUM_RE = /(~?\d[\d,.]*(?:st|nd|rd|th|M\+|K\+|B\+|%\+?|\+|x)?(?:\/YR)?)/g;

// Wraps numeric tokens in a highlight span so figures pop out of prose.
const Nums = ({ text }) => (
  <>
    {text.split(NUM_RE).map((part, i) =>
      i % 2 === 1 ? <span className="num" key={i}>{part}</span> : part
    )}
  </>
);

export default Nums;
