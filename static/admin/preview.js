// Vorschau-Bereich im CMS (/admin/).
//
// /style.css ist das gebaute Stylesheet der Website (sass/style.scss) und wird
// bei jedem Build neu erzeugt. Es hier einzubinden, statt die Regeln zu
// kopieren, hält die Vorschau automatisch auf dem Stand der Seite – Floats,
// Bildunterschriften und Typografie inklusive.
CMS.registerPreviewStyle('/style.css');

// Rahmen aus templates/page.html nachbilden. Ohne diese Klassen greifen die
// Regeln unter `.entry-content` (Linkfarben, Überschriften, Abstände) nicht.
// Bewusst ohne Banner und Navigation: die Vorschau ist schmal, und beides
// würde bei Änderungen an base.html bzw. data/nav.toml veralten.
const PagePreview = ({ entry, widgetFor }) => html`
  <div class="page-frame">
    <main class="content-area">
      <article class="post">
        <div class="entry-content">
          <h1 class="post-title">${entry.getIn(['data', 'title'])}</h1>
          ${widgetFor('body')}
        </div>
      </article>
    </main>
  </div>
`;

CMS.registerPreviewTemplate('pages', PagePreview);
