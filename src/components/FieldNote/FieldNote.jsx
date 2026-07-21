import Eyebrow from "../Eyebrow/Eyebrow.jsx";

export default function FieldNote({
  eyebrow = "Note from the trail",
  quote = "“The afternoon doesn’t need to be productive to be well spent.”",
  meta = "FIELDNOTE NO. 07 · JULY",
  artCaption = "STAY OUT A LITTLE LONGER",
}) {
  const captionWords = artCaption.split(" ");
  const captionBreak = Math.ceil(captionWords.length / 2);

  return (
    <section className="field-note" id="field-notes">
      <div className="field-note-card">
        <Eyebrow label={eyebrow} />
        <blockquote>{quote}</blockquote>
        <p className="field-note-meta">{meta}</p>
      </div>
      <div className="field-note-art" aria-hidden="true">
        <div className="moon" />
        <div className="hill hill-back" />
        <div className="hill hill-front" />
        <span className="art-star star-one">✦</span>
        <span className="art-star star-two">✦</span>
        <span className="art-caption">
          {captionWords.slice(0, captionBreak).join(" ")}<br />
          {captionWords.slice(captionBreak).join(" ")}
        </span>
      </div>
    </section>
  );
}
