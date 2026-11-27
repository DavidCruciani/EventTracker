/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var Pr=`/*
 * Shared by the elements that show a preview of JSON: the body, the editor above it, and the
 * small pieces they have in common.
 */
.data-body {
  display: grid;
  gap: var(--_space-4);
  padding: var(--_space-4) var(--_space-5);
  background: var(--_surface);
  container-type: inline-size;
  overscroll-behavior: auto;
}

:host([max-height]) .data-body,
.vt[data-fullscreen] .data-body {
  overscroll-behavior: contain;
}

.data-edit > .editor-body {
  max-height: min(40vh, 320px);
  border-bottom: 1px solid var(--_border);
}

.data-none {
  margin: 0;
  color: var(--_fg-muted);
  font: 400 var(--_font-size-ui) / 1.5 var(--_font-ui);
}

.data-chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--_space-1);
}

.data-chip {
  min-height: 28px;
  padding: 2px 10px;
  border: 1px solid var(--_border-strong);
  border-radius: var(--_radius-full);
  background: transparent;
  color: var(--_fg-muted);
  font: 500 var(--_font-size-small) / 1.4 var(--_font-ui);
  cursor: pointer;
}

.data-chip:hover {
  background: var(--_accent-soft);
  color: var(--_fg);
}

.data-chip[aria-pressed='true'] {
  border-color: var(--_accent);
  background: var(--_accent-soft);
  color: var(--_fg);
}

.data-chip:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 1px;
}

.data-input {
  width: 100%;
  min-height: 36px;
  padding: 0 var(--_space-3);
  border: 1px solid var(--_border-strong);
  border-radius: var(--_radius-sm);
  background: var(--_surface-sunken);
  color: var(--_fg);
  font: 400 var(--_font-size-ui) / 1.4 var(--_font-ui);
}

.data-input:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 1px;
}

@media (pointer: coarse) {
  .data-chip {
    min-height: 44px;
  }
}
`;/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var ui=Object.create,$r=Object.defineProperty,hi=Object.getOwnPropertyDescriptor,pi=Object.getOwnPropertyNames,gi=Object.getPrototypeOf,fi=Object.prototype.hasOwnProperty,Fr=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}},mi=(e,t,a,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of pi(t))!fi.call(e,i)&&i!==a&&$r(e,i,{get:()=>t[i],enumerable:!(r=hi(t,i))||r.enumerable});return e},Ur=(e,t,a)=>(a=e!=null?ui(gi(e)):{},mi(t||!e||!e.__esModule?$r(a,"default",{value:e,enumerable:!0}):a,e)),cr=Object.freeze({theme:"auto",lightTheme:"light",darkTheme:"dark",lang:"en",maxSize:2097152,highlightLimit:3e5,maxDepth:512,fetchTimeout:15e3,languagesUrl:"",syntaxTheme:"",syntaxThemeDark:"",syntaxThemesUrl:"",vendorUrl:""}),bi=Object.freeze({maxSize:50*1024*1024,highlightLimit:5*1024*1024,maxDepth:1e4,fetchTimeout:12e4}),Vt={...cr},dr=new Set;function de(){return Object.freeze({...Vt})}function fr(e){if(!e||typeof e!="object")return de();let t={...Vt};for(let[r,i]of Object.entries(e))vi(r,i);let a=new Set(Object.keys(Vt).filter(r=>Vt[r]!==t[r]));if(a.size)for(let r of dr)r(a);return de()}function vi(e,t){if(!Object.prototype.hasOwnProperty.call(cr,e)){console.warn(`[vitrine] Unknown configuration option "${e}".`);return}let a=e;if(typeof cr[a]=="number"){let r=bi[a];if(typeof t!="number"||!Number.isFinite(t)||t<=0){console.warn(`[vitrine] Option "${e}" must be a positive number.`);return}Vt[a]=Math.min(Math.floor(t),r??t);return}if(typeof t!="string"||t.length>2048){console.warn(`[vitrine] Option "${e}" must be a string.`);return}Vt[a]=t.trim()}function Hr(e){return dr.add(e),()=>dr.delete(e)}var ge=Object.freeze({READY:"vt-ready",COPY:"vt-copy",SEARCH:"vt-search",TAB_CHANGE:"vt-tab-change",INPUT:"vt-input",CHANGE:"vt-change",MODE_CHANGE:"vt-mode-change",TAG_ADD:"vt-tag-add",TAG_REMOVE:"vt-tag-remove",TAG_CREATE:"vt-tag-create",TAG_CLICK:"vt-tag-click",SORT:"vt-sort",FULLSCREEN_CHANGE:"vt-fullscreen-change",LAYOUT_CHANGE:"vt-layout-change",SELECT:"vt-select",TOGGLE:"vt-toggle",FILTER_CHANGE:"vt-filter-change",TYPING_END:"vt-typing-end",CHANGE_NAVIGATE:"vt-change-navigate",STEP_TOGGLE:"vt-step-toggle",JOB_CHANGE:"vt-job-change",MATCH:"vt-match",BULK_ACTION:"vt-bulk-action",CELL_EDIT:"vt-cell-edit",COLUMN_CHANGE:"vt-column-change",ROW_ACTIVATE:"vt-row-activate",STATUS_CHANGE:"vt-status-change",DATE_CHANGE:"vt-date-change",EVENT_SELECT:"vt-event-select",PRICING_CHANGE:"vt-pricing-change",PLAN_SELECT:"vt-plan-select",TASK_ADD:"vt-task-add",TASK_MOVE:"vt-task-move",TASK_EDIT:"vt-task-edit",TASK_DELETE:"vt-task-delete",COUNTDOWN_END:"vt-countdown-end",FILE_ADD:"vt-file-add",FILE_REMOVE:"vt-file-remove",UPLOAD_START:"vt-upload-start",UPLOAD_PROGRESS:"vt-upload-progress",UPLOAD_DONE:"vt-upload-done",UPLOAD_ERROR:"vt-upload-error",DOWNLOAD:"vt-download",GENERATE:"vt-generate",BREACH:"vt-breach",ROTATE:"vt-rotate",CONSENT:"vt-consent",HASH:"vt-hash",VERIFY:"vt-verify",LOADING_START:"vt-loading-start",LOADING_END:"vt-loading-end",PROGRESS:"vt-progress",COMPLETE:"vt-complete",CANCEL:"vt-cancel",ERROR:"vt-error"});function xe(e,t,a){return e.dispatchEvent(new CustomEvent(t,{detail:a,bubbles:!0,composed:!0,cancelable:!0}))}var qr=Object.freeze({copy:"Copy",copyCode:"Copy code",copied:"Copied",copyFailed:"Copy failed",copySource:"Copy source",download:"Download",search:"Search",searchPlaceholder:"Search\u2026",searchNext:"Next match",searchPrevious:"Previous match",searchClose:"Close search",searchCount:"{current} / {total}",searchCountCapped:"{current} / {total}+",searchNone:"No matches",searchResults:"{total} matches",wrap:"Toggle line wrap",showMore:"Show all {count} lines",preview:"Preview",source:"Source",split:"Split",swapPanes:"Swap panes",stackPanes:"Stack panes",syncScroll:"Sync scrolling",tabs:"View",actions:"Actions",toc:"Table of contents",anchor:"Link to this section",table:"Table",tree:"Tree",raw:"Raw",expandAll:"Expand all",collapseAll:"Collapse all",copyPath:"Copy path",copyValue:"Copy value",items:"{count} items",item:"1 item",keys:"{count} keys",key:"1 key",showMoreItems:"Show {count} more",showFullString:"Show full string ({count} characters)",truncated:"Partially expanded: too many nodes.",loading:"Loading\u2026",errorTitle:"Unable to display content",invalidJson:"Invalid JSON at line {line}, column {column}: {message}.",invalidJsonRaw:"Invalid JSON at line {line}, column {column} \u2014 showing raw text.",empty:"Nothing to display",tooLarge:"Content is too large ({size} characters, limit {limit}).",jsonInvalid:"This JSON could not be read: {message}",jsonPathMissing:'Nothing was found at "{path}" in this JSON.',jsonUnusable:"This data cannot be shown by this element.",dataNoList:"Expected a list, or an object with a list under {keys}.",tooDeep:"Nesting is too deep (limit {limit}).",tooComplex:"This document is nested too deeply to display.",unserializable:"This value cannot be converted to JSON (circular reference or BigInt).",highlightSkipped:"Content is large: syntax highlighting is disabled.",loadFailed:'Could not load "{url}": {reason}',remoteBlocked:'Cross-origin URL blocked. Add the "allow-remote" attribute to allow it.',unsafeUrl:"URL blocked: only http(s) URLs can be loaded.",timeout:"Request timed out.",added:"Added",removed:"Removed",code:"Code",edit:"Edit",splitView:"Side by side",unifiedView:"Unified",diffStats:"+{added} \u2212{removed}",diffSimplified:"Many changes: the comparison is simplified to removed and added blocks.",noDifferences:"No differences",previousChange:"Previous change",nextChange:"Next change",changePosition:"{current} of {total}",changeTotal:"{count} changes",terminal:"Terminal",command:"Command",copyCommand:"Copy command",copyCommands:"Copy commands",replay:"Replay",showMoreLines:"Show {count} more lines",files:"Files",copyTree:"Copy tree",treeStats:"{folders} folders, {files} files",invalidTree:"This tree could not be read: {message}",treeTruncated:"Only the first {limit} entries are shown.",status_added:"added",status_removed:"removed",status_modified:"modified",status_highlighted:"highlighted",httpExchange:"Exchange",httpRequest:"Request",httpResponse:"Response",httpBody:"Body",httpHeaders:"Headers",httpQuery:"Query",httpNone:"None",httpNoBody:"No body",httpConnection:"Connection",httpEntry:"Entry",httpEntryPrevious:"Previous entry",httpEntryNext:"Next entry",httpEntryCount:"{index} of {total}",httpServerIp:"Server IP",httpVersion:"HTTP version",httpMimeType:"MIME type",httpBodySize:"Body size (on the wire)",httpContentSize:"Content size (decoded)",httpTransferSize:"Transfer size",httpTlsProtocol:"TLS protocol",httpTlsCipher:"Cipher",httpTlsSubject:"Certificate subject",httpTlsSans:"Alternative names",httpTlsIssuer:"Issuer",httpTlsValidFrom:"Valid from",httpTlsValidTo:"Valid to",httpTlsExpired:"expired",httpBinary:"Binary content ({type})",httpImage:"Response image ({type})",copyUrl:"Copy URL",codeLanguage:"Language",showSecrets:"Show secrets",hideSecrets:"Hide secrets",secretsShown:"Secrets shown",secretsHidden:"Secrets hidden",secretsInCode:"Credentials are masked in this code. Replace them with your own.",invalidHttp:"This HTTP message could not be read: {message}",log:"Log",followLog:"Follow new lines",levelToggle:"Show or hide {level} entries",logNoMatch:"No entry matches the filters.",chartView:"Chart",legend:"Legend",seriesToggle:"Show or hide {name}",copyData:"Copy data",chartSummary:"{type} with {series} series and {points} points.",chartRange:"{name} from {min} to {max}",chart_line:"Line chart",chart_area:"Area chart",chart_bar:"Bar chart",chart_pie:"Donut chart",chartError:"This data could not be charted: {message}",chartTruncated:"Only the first 5,000 points of each series are shown.",chartLoadFailed:"The chart library could not be loaded: {message}",openapiInvalid:"This API description could not be read: {message}",openapiYamlFailed:"The YAML reader could not be loaded: {message}",openapiTruncated:"Only the first 2,000 endpoints are shown.",openapiServers:"Servers",openapiAuth:"Authentication",openapiEndpoints:"Endpoints",openapiTags:"Tags",openapiAllTags:"All",openapiNoMatch:"No endpoint matches.",openapiDeprecated:"deprecated",openapiParameters:"Parameters",openapiName:"Name",openapiIn:"In",openapiType:"Type",openapiDescription:"Description",openapiRequired:"required",openapiRequestBody:"Request body",openapiResponses:"Responses",openapiExample:"Example",openapiExampleValue:"Example",unchangedLines:"Show {count} unchanged lines",copyPatch:"Copy patch",changes:"Changes",original:"Original",modified:"Modified",patch:"Patch",tags:"Tags",noTags:"No tags",addTag:"Add a tag",tagPlaceholder:"tag",suggestions:"Suggestions",createTag:'Create "{tag}"',removeTag:"Remove {tag}",tagAdded:"{tag} added",tagRemoved:"{tag} removed",pressAgainToRemove:"Press Backspace again to remove {tag}",tagDuplicate:"{tag} is already selected.",tagDisabled:"{tag} cannot be selected.",tagLimit:"You can select up to {max} tags.",tagNotAllowed:"{tag} is not in the list.",tagTooLong:"{tag} is too long.",tagInvalid:"{tag} is not a valid tag.",tagRefused:"{tag} was refused.",tagsRequired:"Select at least one tag.",tagCount:"{count} tags",tagCountOne:"1 tag",tagCountMax:"{count} / {max} tags",browseTags:"Browse all tags",otherTags:"Other",clearTags:"Remove all tags",filterTags:"Filter tags",tagsFound:"{count} tags",invalidTags:'The tags must be a JSON array, or an object with "value" and "options".',rowsRange:"Rows {from}\u2013{to} of {total}",noRows:"No rows",firstPage:"First page",previousPage:"Previous page",nextPage:"Next page",lastPage:"Last page",sortBy:"Sort by {name}",column:"Column {n}",rowNumber:"Row",csvStatus:"{rows} rows \xD7 {columns} columns",csvUnclosed:"Unclosed quote starting at line {line}.",tooManyColumns:"Only the first {limit} columns are shown.",matchingRows:"{count} matching rows",undo:"Undo",redo:"Redo",fullscreen:"Full screen",exitFullscreen:"Exit full screen",stopEditing:"Stop editing",editor:"Editor",validJson:"Valid JSON"}),yi=Object.freeze({copy:"Copier",copyCode:"Copier le code",copied:"Copi\xE9",copyFailed:"\xC9chec de la copie",copySource:"Copier la source",download:"T\xE9l\xE9charger",search:"Rechercher",searchPlaceholder:"Rechercher\u2026",searchNext:"R\xE9sultat suivant",searchPrevious:"R\xE9sultat pr\xE9c\xE9dent",searchClose:"Fermer la recherche",searchCount:"{current} / {total}",searchCountCapped:"{current} / {total}+",searchNone:"Aucun r\xE9sultat",searchResults:"{total} r\xE9sultats",wrap:"Activer/d\xE9sactiver le retour \xE0 la ligne",showMore:"Afficher les {count} lignes",preview:"Aper\xE7u",source:"Source",split:"C\xF4te \xE0 c\xF4te",swapPanes:"Inverser les panneaux",stackPanes:"Empiler les panneaux",syncScroll:"Synchroniser le d\xE9filement",tabs:"Affichage",actions:"Actions",toc:"Table des mati\xE8res",anchor:"Lien vers cette section",table:"Tableau",tree:"Arbre",raw:"Brut",expandAll:"Tout d\xE9plier",collapseAll:"Tout replier",copyPath:"Copier le chemin",copyValue:"Copier la valeur",items:"{count} \xE9l\xE9ments",item:"1 \xE9l\xE9ment",keys:"{count} cl\xE9s",key:"1 cl\xE9",showMoreItems:"Afficher {count} de plus",showFullString:"Afficher toute la cha\xEEne ({count} caract\xE8res)",truncated:"D\xE9pliage partiel : trop de n\u0153uds.",loading:"Chargement\u2026",errorTitle:"Impossible d\u2019afficher le contenu",invalidJson:"JSON invalide \xE0 la ligne {line}, colonne {column} : {message}.",invalidJsonRaw:"JSON invalide \xE0 la ligne {line}, colonne {column} \u2014 affichage du texte brut.",empty:"Rien \xE0 afficher",tooLarge:"Contenu trop volumineux ({size} caract\xE8res, limite {limit}).",jsonInvalid:"Ce JSON n'a pas pu \xEAtre lu : {message}",jsonPathMissing:"Rien n\u2019a \xE9t\xE9 trouv\xE9 \xE0 \xAB {path} \xBB dans ce JSON.",jsonUnusable:"Ces donn\xE9es ne peuvent pas \xEAtre affich\xE9es par cet \xE9l\xE9ment.",dataNoList:"Une liste \xE9tait attendue, ou un objet avec une liste sous {keys}.",tooDeep:"Imbrication trop profonde (limite {limit}).",tooComplex:"Ce document est trop imbriqu\xE9 pour \xEAtre affich\xE9.",unserializable:"Cette valeur ne peut pas \xEAtre convertie en JSON (r\xE9f\xE9rence circulaire ou BigInt).",highlightSkipped:"Contenu volumineux : coloration syntaxique d\xE9sactiv\xE9e.",loadFailed:"Impossible de charger \xAB {url} \xBB : {reason}",remoteBlocked:"URL d\u2019une autre origine bloqu\xE9e. Ajoutez l\u2019attribut \xAB allow-remote \xBB pour l\u2019autoriser.",unsafeUrl:"URL bloqu\xE9e : seules les URL http(s) peuvent \xEAtre charg\xE9es.",timeout:"D\xE9lai de la requ\xEAte d\xE9pass\xE9.",added:"Ajout\xE9",removed:"Supprim\xE9",code:"Code",edit:"Modifier",splitView:"C\xF4te \xE0 c\xF4te",unifiedView:"Unifi\xE9",diffStats:"+{added} \u2212{removed}",diffSimplified:"Beaucoup de changements : la comparaison est simplifi\xE9e en blocs retir\xE9s et ajout\xE9s.",noDifferences:"Aucune diff\xE9rence",previousChange:"Modification pr\xE9c\xE9dente",nextChange:"Modification suivante",changePosition:"{current} sur {total}",changeTotal:"Modifications : {count}",terminal:"Terminal",command:"Commande",copyCommand:"Copier la commande",copyCommands:"Copier les commandes",replay:"Rejouer",showMoreLines:"Afficher {count} lignes de plus",files:"Fichiers",copyTree:"Copier l'arborescence",treeStats:"{folders} dossiers, {files} fichiers",invalidTree:"Impossible de lire cette arborescence : {message}",treeTruncated:"Seules les {limit} premi\xE8res entr\xE9es sont affich\xE9es.",status_added:"ajout\xE9",status_removed:"supprim\xE9",status_modified:"modifi\xE9",status_highlighted:"mis en \xE9vidence",httpExchange:"\xC9change",httpRequest:"Requ\xEAte",httpResponse:"R\xE9ponse",httpBody:"Corps",httpHeaders:"En-t\xEAtes",httpQuery:"Param\xE8tres",httpNone:"Aucun",httpNoBody:"Pas de corps",httpConnection:"Connexion",httpEntry:"Entr\xE9e",httpEntryPrevious:"Entr\xE9e pr\xE9c\xE9dente",httpEntryNext:"Entr\xE9e suivante",httpEntryCount:"{index} sur {total}",httpServerIp:"IP du serveur",httpVersion:"Version HTTP",httpMimeType:"Type MIME",httpBodySize:"Taille du corps (transmise)",httpContentSize:"Taille du contenu (d\xE9cod\xE9)",httpTransferSize:"Taille transf\xE9r\xE9e",httpTlsProtocol:"Protocole TLS",httpTlsCipher:"Chiffrement",httpTlsSubject:"Sujet du certificat",httpTlsSans:"Noms alternatifs",httpTlsIssuer:"\xC9metteur",httpTlsValidFrom:"Valide \xE0 partir du",httpTlsValidTo:"Valide jusqu\u2019au",httpTlsExpired:"expir\xE9",httpBinary:"Contenu binaire ({type})",httpImage:"Image de la r\xE9ponse ({type})",copyUrl:"Copier l'URL",codeLanguage:"Langage",showSecrets:"Afficher les secrets",hideSecrets:"Masquer les secrets",secretsShown:"Secrets affich\xE9s",secretsHidden:"Secrets masqu\xE9s",secretsInCode:"Les identifiants sont masqu\xE9s dans ce code. Remplacez-les par les v\xF4tres.",invalidHttp:"Impossible de lire ce message HTTP : {message}",log:"Journal",followLog:"Suivre les nouvelles lignes",levelToggle:"Afficher ou masquer les entr\xE9es {level}",logNoMatch:"Aucune entr\xE9e ne correspond aux filtres.",chartView:"Graphique",legend:"L\xE9gende",seriesToggle:"Afficher ou masquer {name}",copyData:"Copier les donn\xE9es",chartSummary:"{type} avec {series} s\xE9ries et {points} points.",chartRange:"{name} de {min} \xE0 {max}",chart_line:"Graphique en courbes",chart_area:"Graphique en aires",chart_bar:"Graphique en barres",chart_pie:"Graphique en anneau",chartError:"Impossible de tracer ces donn\xE9es : {message}",chartTruncated:"Seuls les 5 000 premiers points de chaque s\xE9rie sont affich\xE9s.",chartLoadFailed:"Impossible de charger la biblioth\xE8que de graphiques : {message}",openapiInvalid:"Impossible de lire cette description d\u2019API : {message}",openapiYamlFailed:"Impossible de charger le lecteur YAML : {message}",openapiTruncated:"Seuls les 2 000 premiers points d\u2019acc\xE8s sont affich\xE9s.",openapiServers:"Serveurs",openapiAuth:"Authentification",openapiEndpoints:"Points d\u2019acc\xE8s",openapiTags:"Tags",openapiAllTags:"Tous",openapiNoMatch:"Aucun point d\u2019acc\xE8s ne correspond.",openapiDeprecated:"obsol\xE8te",openapiParameters:"Param\xE8tres",openapiName:"Nom",openapiIn:"Emplacement",openapiType:"Type",openapiDescription:"Description",openapiRequired:"requis",openapiRequestBody:"Corps de la requ\xEAte",openapiResponses:"R\xE9ponses",openapiExample:"Exemple",openapiExampleValue:"Exemple",unchangedLines:"Afficher {count} lignes inchang\xE9es",copyPatch:"Copier le patch",changes:"Modifications",original:"Original",modified:"Modifi\xE9",patch:"Patch",tags:"Tags",noTags:"Aucun tag",addTag:"Ajouter un tag",tagPlaceholder:"tag",suggestions:"Suggestions",createTag:"Cr\xE9er \xAB {tag} \xBB",removeTag:"Retirer {tag}",tagAdded:"{tag} ajout\xE9",tagRemoved:"{tag} retir\xE9",pressAgainToRemove:"Appuyez de nouveau sur Retour arri\xE8re pour retirer {tag}",tagDuplicate:"{tag} est d\xE9j\xE0 s\xE9lectionn\xE9.",tagDisabled:"{tag} ne peut pas \xEAtre s\xE9lectionn\xE9.",tagLimit:"Vous pouvez s\xE9lectionner jusqu\u2019\xE0 {max} tags.",tagNotAllowed:"{tag} n\u2019est pas dans la liste.",tagTooLong:"{tag} est trop long.",tagInvalid:"{tag} n\u2019est pas un tag valide.",tagRefused:"{tag} a \xE9t\xE9 refus\xE9.",tagsRequired:"S\xE9lectionnez au moins un tag.",tagCount:"{count} tags",tagCountOne:"1 tag",tagCountMax:"{count} / {max} tags",browseTags:"Parcourir tous les tags",otherTags:"Autres",clearTags:"Retirer tous les tags",filterTags:"Filtrer les tags",tagsFound:"{count} tags",invalidTags:"Les tags doivent \xEAtre un tableau JSON, ou un objet avec \xAB value \xBB et \xAB options \xBB.",rowsRange:"Lignes {from}\u2013{to} sur {total}",noRows:"Aucune ligne",firstPage:"Premi\xE8re page",previousPage:"Page pr\xE9c\xE9dente",nextPage:"Page suivante",lastPage:"Derni\xE8re page",sortBy:"Trier par {name}",column:"Colonne {n}",rowNumber:"Ligne",csvStatus:"{rows} lignes \xD7 {columns} colonnes",csvUnclosed:"Guillemet non ferm\xE9 \xE0 partir de la ligne {line}.",tooManyColumns:"Seules les {limit} premi\xE8res colonnes sont affich\xE9es.",matchingRows:"{count} lignes correspondantes",undo:"Annuler",redo:"R\xE9tablir",fullscreen:"Plein \xE9cran",exitFullscreen:"Quitter le plein \xE9cran",stopEditing:"Terminer la modification",editor:"\xC9diteur",validJson:"JSON valide"}),Gr={},Ra=new Map;function Vr(e){for(let[t,a]of Object.entries(e))t==="en"?Object.assign(Gr,a):Ra.set(t,{...Ra.get(t)??{},...a});for(let t of ur)t()}var Br=new Map([["en",qr],["fr",yi]]);var ur=new Set;function Wr(e){return ur.add(e),()=>ur.delete(e)}function mr(e){let t=Br.get(e),a=Br.get(String(e).split("-")[0]);return(r,i)=>{let o=String(e).split("-")[0],c=t?.[r]??a?.[r]??Ra.get(e)?.[r]??Ra.get(o)?.[r]??qr[r]??Gr[r]??String(r);return i?c.replace(/\{(\w+)\}/g,(u,h)=>Object.prototype.hasOwnProperty.call(i,h)?String(i[h]):u):c}}function oa(e,t){try{return new Intl.NumberFormat(t).format(e)}catch{return String(e)}}var xi=`/* Vitrine Light \u2014 default light theme. Values: docs/DESIGN_SYSTEM.md \xA72. */
[data-theme='light'] {
  color-scheme: light;
  --vt-bg: #f3f4f1;
  --vt-surface: #ffffff;
  --vt-surface-sunken: #eaece7;
  --vt-surface-raised: #ffffff;
  --vt-border: #d6d9d2;
  --vt-border-strong: #b9beb4;
  --vt-fg: #11151c;
  --vt-fg-muted: #4a5260;
  --vt-accent: #14b8a6;
  --vt-accent-fg: #0a6e6f;
  --vt-on-accent: #11151c;
  --vt-accent-soft: rgba(20, 184, 166, 0.12);
  --vt-highlight: rgba(242, 169, 59, 0.35);
  --vt-highlight-current: rgba(242, 169, 59, 0.7);
  --vt-line-highlight: rgba(20, 184, 166, 0.1);
  --vt-success: #0a6e6f;
  --vt-warning: #a6510b;
  --vt-danger: #b2384f;
  --vt-info: #2f55c9;
  --vt-diff-added: rgba(20, 184, 166, 0.12);
  --vt-diff-removed: rgba(178, 56, 79, 0.12);
  --vt-shadow: 0 8px 24px rgba(17, 21, 28, 0.12);
  --vt-syntax-keyword: #7a3ec8;
  --vt-syntax-string: #0a6e6f;
  --vt-syntax-number: #a6510b;
  --vt-syntax-function: #2f55c9;
  --vt-syntax-type: #b2384f;
  --vt-syntax-comment: #5f6773;
  --vt-syntax-attr: #2f55c9;
  --vt-syntax-tag: #b2384f;
  --vt-syntax-meta: #4a5260;
}
`,wi=`/* Vitrine Dark \u2014 default dark theme. Values: docs/DESIGN_SYSTEM.md \xA72. */
[data-theme='dark'] {
  color-scheme: dark;
  --vt-bg: #11151c;
  --vt-surface: #171c25;
  --vt-surface-sunken: #0c0f14;
  --vt-surface-raised: #1e2430;
  --vt-border: #262d3a;
  --vt-border-strong: #3a4354;
  --vt-fg: #e8eae6;
  --vt-fg-muted: #9aa3b2;
  --vt-accent: #14b8a6;
  --vt-accent-fg: #14b8a6;
  --vt-on-accent: #11151c;
  --vt-accent-soft: rgba(20, 184, 166, 0.16);
  --vt-highlight: rgba(242, 169, 59, 0.3);
  --vt-highlight-current: rgba(242, 169, 59, 0.6);
  --vt-line-highlight: rgba(20, 184, 166, 0.12);
  --vt-success: #14b8a6;
  --vt-warning: #f2a93b;
  --vt-danger: #ff8f73;
  --vt-info: #7c9cff;
  --vt-diff-added: rgba(20, 184, 166, 0.16);
  --vt-diff-removed: rgba(255, 143, 115, 0.14);
  --vt-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  --vt-syntax-keyword: #c4a5ff;
  --vt-syntax-string: #5eead4;
  --vt-syntax-number: #f2a93b;
  --vt-syntax-function: #7c9cff;
  --vt-syntax-type: #ff8f73;
  --vt-syntax-comment: #8a93a3;
  --vt-syntax-attr: #7c9cff;
  --vt-syntax-tag: #ff8f73;
  --vt-syntax-meta: #9aa3b2;
}
`,_i=`/* Vitrine Dim \u2014 softer, blue-grey dark theme for long reading sessions. */
[data-theme='dim'] {
  color-scheme: dark;
  --vt-bg: #1b2230;
  --vt-surface: #212a3a;
  --vt-surface-sunken: #192030;
  --vt-surface-raised: #29334a;
  --vt-border: #33405a;
  --vt-border-strong: #46557a;
  --vt-fg: #dce2ec;
  --vt-fg-muted: #a3adc0;
  --vt-accent: #14b8a6;
  --vt-accent-fg: #2dd4bf;
  --vt-on-accent: #11151c;
  --vt-accent-soft: rgba(45, 212, 191, 0.16);
  --vt-highlight: rgba(242, 169, 59, 0.3);
  --vt-highlight-current: rgba(242, 169, 59, 0.6);
  --vt-line-highlight: rgba(45, 212, 191, 0.12);
  --vt-success: #2dd4bf;
  --vt-warning: #f2a93b;
  --vt-danger: #ff9b82;
  --vt-info: #8faeff;
  --vt-diff-added: rgba(45, 212, 191, 0.16);
  --vt-diff-removed: rgba(255, 155, 130, 0.16);
  --vt-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  --vt-syntax-keyword: #c9aeff;
  --vt-syntax-string: #6ee7d5;
  --vt-syntax-number: #f5b85c;
  --vt-syntax-function: #8faeff;
  --vt-syntax-type: #ff9b82;
  --vt-syntax-comment: #95a0b5;
  --vt-syntax-attr: #8faeff;
  --vt-syntax-tag: #ff9b82;
  --vt-syntax-meta: #a3adc0;
}
`,Ei=`/* Vitrine Paper \u2014 warm, low-glare light theme. */
[data-theme='paper'] {
  color-scheme: light;
  --vt-bg: #f4efe4;
  --vt-surface: #fbf8f1;
  --vt-surface-sunken: #f0e9da;
  --vt-surface-raised: #fffdf8;
  --vt-border: #ddd3c0;
  --vt-border-strong: #c3b79f;
  --vt-fg: #2b2620;
  --vt-fg-muted: #5c5347;
  --vt-accent: #14b8a6;
  --vt-accent-fg: #0a6566;
  --vt-on-accent: #11151c;
  --vt-accent-soft: rgba(20, 184, 166, 0.14);
  --vt-highlight: rgba(242, 169, 59, 0.38);
  --vt-highlight-current: rgba(242, 169, 59, 0.72);
  --vt-line-highlight: rgba(20, 184, 166, 0.11);
  --vt-success: #0a6566;
  --vt-warning: #974a09;
  --vt-danger: #a63148;
  --vt-info: #2b4fbd;
  --vt-diff-added: rgba(20, 184, 166, 0.14);
  --vt-diff-removed: rgba(166, 49, 72, 0.12);
  --vt-shadow: 0 8px 24px rgba(43, 38, 32, 0.12);
  --vt-syntax-keyword: #7239bd;
  --vt-syntax-string: #0a6566;
  --vt-syntax-number: #974a09;
  --vt-syntax-function: #2b4fbd;
  --vt-syntax-type: #a63148;
  --vt-syntax-comment: #6b6255;
  --vt-syntax-attr: #2b4fbd;
  --vt-syntax-tag: #a63148;
  --vt-syntax-meta: #5c5347;
}
`,Ai=`/* Vitrine High Contrast \u2014 maximum legibility (WCAG AAA text contrast). */
[data-theme='high-contrast'] {
  color-scheme: dark;
  --vt-bg: #000000;
  --vt-surface: #000000;
  --vt-surface-sunken: #0a0a0a;
  --vt-surface-raised: #141414;
  --vt-border: #8a8a8a;
  --vt-border-strong: #ffffff;
  --vt-fg: #ffffff;
  --vt-fg-muted: #d6d6d6;
  --vt-accent: #2ee6d0;
  --vt-accent-fg: #5eead4;
  --vt-on-accent: #000000;
  --vt-accent-soft: rgba(46, 230, 208, 0.22);
  --vt-highlight: rgba(255, 214, 0, 0.35);
  --vt-highlight-current: rgba(255, 214, 0, 0.55);
  --vt-line-highlight: rgba(46, 230, 208, 0.18);
  --vt-success: #5eead4;
  --vt-warning: #ffd166;
  --vt-danger: #ffa08a;
  --vt-info: #a8c1ff;
  --vt-diff-added: rgba(46, 230, 208, 0.22);
  --vt-diff-removed: rgba(255, 160, 138, 0.24);
  --vt-shadow: 0 0 0 1px #ffffff;
  --vt-syntax-keyword: #dcc2ff;
  --vt-syntax-string: #7cf5e0;
  --vt-syntax-number: #ffd166;
  --vt-syntax-function: #a8c1ff;
  --vt-syntax-type: #ffb3a1;
  --vt-syntax-comment: #c8c8c8;
  --vt-syntax-attr: #a8c1ff;
  --vt-syntax-tag: #ffb3a1;
  --vt-syntax-meta: #e0e0e0;
}
`,Zo=Object.freeze(["bg","surface","surface-sunken","surface-raised","border","border-strong","fg","fg-muted","accent","accent-fg","on-accent","accent-soft","highlight","highlight-current","line-highlight","success","warning","danger","info","diff-added","diff-removed","shadow","syntax-keyword","syntax-string","syntax-number","syntax-function","syntax-type","syntax-comment","syntax-attr","syntax-tag","syntax-meta"]),St=new Map,kt=new CSSStyleSheet;function ki(e){let t=/\[data-theme='([a-z0-9-]+)'\]/.exec(e)?.[1];if(!t)throw new Error("[vitrine] Theme file without a [data-theme] selector.");let a=/color-scheme:\s*(light|dark)\s*;/.exec(e)?.[1]==="dark"?"dark":"light",r={};for(let[,i,o]of e.matchAll(/--vt-([a-z0-9-]+)\s*:\s*([^;]+);/g))r[i]=o.trim();return{name:t,definition:{colorScheme:a,tokens:r}}}for(let e of[xi,wi,_i,Ei,Ai]){let{name:t,definition:a}=ki(e);St.set(t,a)}var Kr=Object.freeze([...St.keys()]);function Ma(e){let t=St.get(e);return t?{colorScheme:t.colorScheme,tokens:{...t.tokens}}:void 0}function Si(){for(;kt.cssRules.length;)kt.deleteRule(0);for(let[e,t]of St){let a=kt.insertRule(`.vt[data-theme="${e}"] {}`,kt.cssRules.length),r=kt.cssRules[a].style;r.setProperty("color-scheme",t.colorScheme);for(let[i,o]of Object.entries(t.tokens))r.setProperty(`--_${i}`,`var(--vt-${i}, ${o})`)}}Si();var hr=typeof matchMedia=="function"?matchMedia("(prefers-color-scheme: dark)"):null,pr=new Set;function Ti(){for(let e of pr)e()}hr?.addEventListener?.("change",Ti);function Jr(e){return pr.add(e),()=>pr.delete(e)}function Yr(e){let t=de(),a=e?.trim().toLowerCase()||t.theme;if(a!=="auto"&&!St.has(a)&&(a=St.has(t.theme)?t.theme:"auto"),a!=="auto")return a;let r=hr?.matches?t.darkTheme:t.lightTheme;return St.has(r)?r:hr?.matches?"dark":"light"}var Ni="",Zr="",Xr="";function Qr(e){Ni=e}function en(e){Xr=e}function tn(){return Xr}function an(e){Zr=e}function Ci(){return Zr}var Oi=Object.freeze({"1c-light":0,"a11y-dark":1,"a11y-light":0,agate:1,"an-old-hope":1,androidstudio:1,"arduino-light":0,arta:1,ascetic:0,"atom-one-dark":1,"atom-one-dark-reasonable":1,"atom-one-light":0,"base16-3024":1,"base16-apathy":1,"base16-apprentice":1,"base16-ashes":1,"base16-atelier-cave":1,"base16-atelier-cave-light":0,"base16-atelier-dune":1,"base16-atelier-dune-light":0,"base16-atelier-estuary":1,"base16-atelier-estuary-light":0,"base16-atelier-forest":1,"base16-atelier-forest-light":0,"base16-atelier-heath":1,"base16-atelier-heath-light":0,"base16-atelier-lakeside":1,"base16-atelier-lakeside-light":0,"base16-atelier-plateau":1,"base16-atelier-plateau-light":0,"base16-atelier-savanna":1,"base16-atelier-savanna-light":0,"base16-atelier-seaside":1,"base16-atelier-seaside-light":0,"base16-atelier-sulphurpool":1,"base16-atelier-sulphurpool-light":0,"base16-atlas":1,"base16-bespin":1,"base16-black-metal":1,"base16-black-metal-bathory":1,"base16-black-metal-burzum":1,"base16-black-metal-dark-funeral":1,"base16-black-metal-gorgoroth":1,"base16-black-metal-immortal":1,"base16-black-metal-khold":1,"base16-black-metal-marduk":1,"base16-black-metal-mayhem":1,"base16-black-metal-nile":1,"base16-black-metal-venom":1,"base16-brewer":1,"base16-bright":1,"base16-brogrammer":1,"base16-brush-trees":0,"base16-brush-trees-dark":1,"base16-chalk":1,"base16-circus":1,"base16-classic-dark":1,"base16-classic-light":0,"base16-codeschool":1,"base16-colors":1,"base16-cupcake":0,"base16-cupertino":0,"base16-danqing":1,"base16-darcula":1,"base16-dark-violet":1,"base16-darkmoss":1,"base16-darktooth":1,"base16-decaf":1,"base16-default-dark":1,"base16-default-light":0,"base16-dirtysea":0,"base16-dracula":1,"base16-edge-dark":1,"base16-edge-light":0,"base16-eighties":1,"base16-embers":1,"base16-equilibrium-dark":1,"base16-equilibrium-gray-dark":1,"base16-equilibrium-gray-light":0,"base16-equilibrium-light":0,"base16-espresso":1,"base16-eva":1,"base16-eva-dim":1,"base16-flat":1,"base16-framer":1,"base16-fruit-soda":0,"base16-gigavolt":1,"base16-github":0,"base16-google-dark":1,"base16-google-light":0,"base16-grayscale-dark":1,"base16-grayscale-light":0,"base16-green-screen":1,"base16-gruvbox-dark-hard":1,"base16-gruvbox-dark-medium":1,"base16-gruvbox-dark-pale":1,"base16-gruvbox-dark-soft":1,"base16-gruvbox-light-hard":0,"base16-gruvbox-light-medium":0,"base16-gruvbox-light-soft":0,"base16-hardcore":1,"base16-harmonic16-dark":1,"base16-harmonic16-light":0,"base16-heetch-dark":1,"base16-heetch-light":0,"base16-helios":1,"base16-hopscotch":1,"base16-horizon-dark":1,"base16-horizon-light":0,"base16-humanoid-dark":1,"base16-humanoid-light":0,"base16-ia-dark":1,"base16-ia-light":0,"base16-icy-dark":1,"base16-ir-black":1,"base16-isotope":1,"base16-kimber":1,"base16-london-tube":1,"base16-macintosh":1,"base16-marrakesh":1,"base16-materia":1,"base16-material":1,"base16-material-darker":1,"base16-material-lighter":0,"base16-material-palenight":1,"base16-material-vivid":1,"base16-mellow-purple":1,"base16-mexico-light":0,"base16-mocha":1,"base16-monokai":1,"base16-nebula":1,"base16-nord":1,"base16-nova":1,"base16-ocean":1,"base16-oceanicnext":1,"base16-one-light":0,"base16-onedark":1,"base16-outrun-dark":1,"base16-papercolor-dark":1,"base16-papercolor-light":0,"base16-paraiso":1,"base16-pasque":1,"base16-phd":1,"base16-pico":1,"base16-pop":1,"base16-porple":1,"base16-qualia":1,"base16-railscasts":1,"base16-rebecca":1,"base16-ros-pine":1,"base16-ros-pine-dawn":0,"base16-ros-pine-moon":1,"base16-sagelight":0,"base16-sandcastle":1,"base16-seti-ui":1,"base16-shapeshifter":0,"base16-silk-dark":1,"base16-silk-light":0,"base16-snazzy":1,"base16-solar-flare":1,"base16-solar-flare-light":0,"base16-solarized-dark":1,"base16-solarized-light":0,"base16-spacemacs":1,"base16-summercamp":1,"base16-summerfruit-dark":1,"base16-summerfruit-light":0,"base16-synth-midnight-terminal-dark":1,"base16-synth-midnight-terminal-light":0,"base16-tango":1,"base16-tender":1,"base16-tomorrow":0,"base16-tomorrow-night":1,"base16-twilight":1,"base16-unikitty-dark":1,"base16-unikitty-light":0,"base16-vulcan":1,"base16-windows-10":1,"base16-windows-10-light":0,"base16-windows-95":1,"base16-windows-95-light":0,"base16-windows-high-contrast":1,"base16-windows-high-contrast-light":0,"base16-windows-nt":1,"base16-windows-nt-light":0,"base16-woodland":1,"base16-xcode-dusk":1,"base16-zenburn":1,"brown-paper":0,"codepen-embed":1,"color-brewer":0,"cybertopia-cherry":0,"cybertopia-dimmer":0,"cybertopia-icecap":0,"cybertopia-saturated":0,dark:1,default:0,devibeans:1,docco:0,equinox:0,far:1,felipec:1,foundation:0,github:0,"github-dark":1,"github-dark-dimmed":1,gml:1,googlecode:0,"gradient-dark":1,"gradient-light":0,grayscale:0,hybrid:1,idea:0,"intellij-light":0,"ir-black":1,"isbl-editor-dark":1,"isbl-editor-light":0,"kimbie-dark":1,"kimbie-light":0,lightfair:0,lioshi:1,magula:0,"mono-blue":0,monokai:1,"monokai-sublime":1,"night-owl":1,"nnfx-dark":1,"nnfx-light":0,nord:1,obsidian:1,"panda-syntax-dark":1,"panda-syntax-light":0,"paraiso-dark":1,"paraiso-light":0,pojoaque:0,purebasic:0,"qtcreator-dark":1,"qtcreator-light":0,rainbow:1,"rose-pine":1,"rose-pine-dawn":0,"rose-pine-moon":1,routeros:0,"school-book":0,"shades-of-purple":1,srcery:1,"stackoverflow-dark":1,"stackoverflow-light":0,sunburst:1,"tokyo-night-dark":1,"tokyo-night-light":0,"tomorrow-night-blue":1,"tomorrow-night-bright":1,vs:0,"vs-dark":1,vs2015:1,xcode:0,xt256:1}),gr=new Map,rn=new Map;function nn(e){if(typeof e!="string")return null;let t=e.trim().toLowerCase().replace(/\//g,"-");return!t||t.length>60?null:Object.prototype.hasOwnProperty.call(Oi,t)?t:null}function sn(e){return rn.get(e)}function on(e){let t=gr.get(e);if(t)return t;let a=Ri(e);return gr.set(e,a),a}async function Ri(e){let t=de().syntaxThemesUrl||Ci();if(!t)return null;try{let a=new URL(`${e}.css`,new URL(t.endsWith("/")?t:`${t}/`,document.baseURI));if(a.protocol!=="https:"&&a.protocol!=="http:")return null;let r=await fetch(a.href,{credentials:"same-origin"});if(!r.ok)throw new Error(`HTTP ${r.status}`);let i=await r.text(),o=new CSSStyleSheet;return o.replaceSync(i),rn.set(e,o),o}catch(a){return console.warn(`[vitrine] Could not load the "${e}" syntax theme.`,a),gr.delete(e),null}}/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */function Ia(e){Qr(new URL("languages/",e).href),an(new URL("syntax-themes/",e).href),en(new URL("vendor/",e).href)}var ua=`/*
 * Syntax highlighting roles for highlight.js classes.
 * Mapping: docs/DESIGN_SYSTEM.md \xA72.3. Colors come from theme tokens.
 */
.hljs-keyword,
.hljs-built_in,
.hljs-literal,
.hljs-bullet,
.hljs-doctag {
  color: var(--_syntax-keyword);
}

.hljs-string,
.hljs-regexp,
.hljs-symbol,
.hljs-char,
.hljs-code,
.hljs-link {
  color: var(--_syntax-string);
}

.hljs-number {
  color: var(--_syntax-number);
}

.hljs-title,
.hljs-title.function_,
.hljs-section,
.hljs-selector-class,
.hljs-selector-id {
  color: var(--_syntax-function);
}

.hljs-type,
.hljs-title.class_,
.hljs-title.class_.inherited__ {
  color: var(--_syntax-type);
}

.hljs-comment,
.hljs-quote {
  color: var(--_syntax-comment);
  font-style: italic;
}

.hljs-attr,
.hljs-attribute,
.hljs-property,
.hljs-template-variable,
.hljs-variable.language_ {
  color: var(--_syntax-attr);
}

.hljs-tag,
.hljs-name,
.hljs-selector-tag,
.hljs-selector-pseudo,
.hljs-selector-attr {
  color: var(--_syntax-tag);
}

.hljs-meta,
.hljs-punctuation,
.hljs-operator,
.hljs-tag .hljs-punctuation {
  color: var(--_syntax-meta);
}

.hljs-meta .hljs-keyword {
  color: var(--_syntax-keyword);
}

.hljs-meta .hljs-string {
  color: var(--_syntax-string);
}

.hljs-addition {
  color: var(--_success);
}

.hljs-deletion {
  color: var(--_danger);
}

.hljs-section,
.hljs-strong {
  font-weight: 600;
}

.hljs-emphasis {
  font-style: italic;
}

.hljs-link {
  text-decoration: underline;
  text-underline-offset: 3px;
}
`;function ut(e){if(e===null)return null;let t=e.trim().toLowerCase();return!(t==="false"||t==="off"||t==="no"||t==="0")}function mn(e,{min:t,max:a,fallback:r}){if(e===null||e.length>32)return r;let i=e.trim();if(!/^[+-]?\d+$/.test(i))return r;let o=Number(i);return Number.isSafeInteger(o)?Math.min(a,Math.max(t,o)):r}function da(e,t,a){if(e===null)return a;let r=e.trim().toLowerCase();return t.includes(r)?r:a}function bn(e,t){let a=0,r=t.length-1;for(;a<=r;){let i=a+r>>1,[o,c]=t[i];if(e<o)r=i-1;else if(e>c)a=i+1;else return!0}return!1}function Mi(e){if(e===null)return null;let t=e.trim().toLowerCase();return/^\d{1,6}(?:\.\d{1,4})?(?:px|em|rem|vh|svh|lvh|dvh|%|ch|lh)$/.test(t)?t:null}function Li(e,t=200){if(!e)return"";let a=e.slice(0,t*4).replace(/[\u0000-\u001f\u007f-\u009f]/g,"").replace(/\s+/g," ").trim();return a.length>t?a.slice(0,t-1)+"\u2026":a}function ji(e,t){let a=(e??"").split(/[\\/]/).pop()??"",r=/[\u0000-\u001f\u007f<>:"|?*]/g;return a.replace(r,"").replace(/^[.\s]+/,"").trim().slice(0,120)||t}async function ln(e,t=document){if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(e),!0}catch{}return Di(e,t)}function Di(e,t){let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.setAttribute("aria-hidden","true"),a.style.position="fixed",a.style.opacity="0",a.style.pointerEvents="none",(t instanceof Document?t.body:t).appendChild(a);try{return a.select(),document.execCommand("copy")}catch{return!1}finally{a.remove()}}function Ii(e,t,a="text/plain"){let r=new Blob([e],{type:`${a};charset=utf-8`}),i=URL.createObjectURL(r),o=document.createElement("a");o.href=i,o.download=t,o.rel="noopener",o.style.display="none",document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function y(e,t={},...a){let r=document.createElement(e);if(t.class&&(r.className=t.class),t.part&&r.setAttribute("part",t.part),t.attrs)for(let[i,o]of Object.entries(t.attrs))o===!1||o===null||o===void 0||r.setAttribute(i,o===!0?"":String(o));if(t.text!==void 0&&(r.textContent=t.text),t.on)for(let[i,o]of Object.entries(t.on))r.addEventListener(i,o);return zi(r,a),r}function zi(e,t){for(let a of t)a==null||a===!1||e.append(typeof a=="string"?document.createTextNode(a):a)}var cn=0;function ha(e){return cn+=1,`vt-${e}-${cn}`}function br(e){let t=e.replace(/\r\n?/g,`
`).split(`
`);for(;t.length&&t[0].trim()==="";)t.shift();for(;t.length&&t[t.length-1].trim()==="";)t.pop();let a=1/0;for(let r of t){if(r.trim()==="")continue;let i=/^[ \t]*/.exec(r);if(a=Math.min(a,i?i[0].length:0),a===0)break}return!Number.isFinite(a)||a===0?t.join(`
`):t.map(r=>r.slice(a)).join(`
`)}function Pi(e,t){let a,r=(...i)=>{clearTimeout(a),a=setTimeout(()=>e(...i),t)};return r.cancel=()=>clearTimeout(a),r}var Bi=new Set(["http:","https:","mailto:","tel:"]),$i=/^data:image\/(?:png|gif|jpe?g|webp|avif);base64,[a-z0-9+/]+=*$/i;function vn(e,t={}){if(typeof e!="string")return!1;let a=0,r=e.length;for(;a<r&&e.charCodeAt(a)<=32;)a+=1;for(;r>a&&e.charCodeAt(r-1)<=32;)r-=1;let i=e.slice(a,r).replace(/[\t\n\r]/g,"");if(i===""||t.allowDataImage&&$i.test(i))return!0;let o=/^([a-z][a-z0-9+.-]*):/i.exec(i);return o?Bi.has(o[1].toLowerCase()+":"):!0}function yn(e){try{return new URL(e,document.baseURI).origin===location.origin}catch{return!1}}var ye=class extends Error{constructor(e,t={},a){super(e,a===void 0?void 0:{cause:a}),this.name="VitrineError",this.code=e,this.params=t}},Fi=new Set(["text/plain","text/markdown","text/x-markdown","application/json","text/json","application/xml","text/xml"]);function Ui(e){for(let r of Array.from(e.children)){if(r.hasAttribute("data-json"))continue;let i=Hi(r);if(i!==null)return i}let t="";for(let r of Array.from(e.childNodes))r.nodeType===Node.TEXT_NODE||r.nodeType===Node.CDATA_SECTION_NODE?t+=r.nodeValue??"":r.nodeType===Node.ELEMENT_NODE&&!r.hasAttribute("data-json")&&(t+=r.textContent??"");let a=br(t);return a===""?null:a}function Hi(e){if(e instanceof HTMLTemplateElement){let t=e.content.children.length>0;return br(t?e.innerHTML:e.content.textContent??"")}return e instanceof HTMLScriptElement&&Fi.has(e.type.trim().toLowerCase())?br(e.textContent??""):null}function Da(e,t){if(e.length>t)throw new ye("tooLarge",{size:e.length,limit:t})}async function dn(e,t){let a=qi(e),r=yn(a.href);if(!r&&!t.allowRemote)throw new ye("remoteBlocked");let i=new AbortController,o=setTimeout(()=>i.abort(new ye("timeout")),t.timeout),c=()=>i.abort(t.signal?.reason);t.signal?.addEventListener("abort",c,{once:!0}),t.signal?.aborted&&c();try{let u=await fetch(a.href,{mode:r?"same-origin":"cors",credentials:"same-origin",redirect:"follow",referrerPolicy:"strict-origin-when-cross-origin",signal:i.signal});if(!u.ok)throw new ye("loadFailed",{url:xn(a),reason:`HTTP ${u.status}`});let h=Number(u.headers.get("content-length"));if(Number.isFinite(h)&&h>t.maxSize*4)throw new ye("tooLarge",{size:h,limit:t.maxSize});return await Gi(u,t.maxSize,i)}catch(u){throw Vi(u,i.signal,a)}finally{clearTimeout(o),t.signal?.removeEventListener("abort",c)}}function qi(e){let t;try{t=new URL(e.trim(),document.baseURI)}catch{throw new ye("unsafeUrl")}if(t.protocol!=="http:"&&t.protocol!=="https:")throw new ye("unsafeUrl");return t}async function Gi(e,t,a){if(!e.body){let c=await e.text();return Da(c,t),c}let r=e.body.getReader(),i=new TextDecoder,o="";for(;;){let{done:c,value:u}=await r.read();if(c)break;if(o+=i.decode(u,{stream:!0}),o.length>t)throw a.abort(),new ye("tooLarge",{size:`> ${t}`,limit:t})}return o+=i.decode(),Da(o,t),o}function Vi(e,t,a){if(e instanceof ye)return e;if(t.aborted&&t.reason instanceof ye)return t.reason;if(e instanceof DOMException&&e.name==="AbortError")return e;let r=e instanceof Error?e.message:String(e);return new ye("loadFailed",{url:xn(a),reason:r},e)}function xn(e){let t=e.origin===location.origin?e.pathname+e.search:e.href;return t.length>120?t.slice(0,119)+"\u2026":t}function un(e){return e instanceof DOMException&&e.name==="AbortError"}var Wi=1e3,Tt=e=>typeof e=="object"&&e!==null&&!Array.isArray(e);function Be(e,t=4e3){return typeof e=="number"&&Number.isFinite(e)?String(e):typeof e=="string"?e.trim().slice(0,t):""}function yr(e,t,a){for(let r of t){let i=Be(e[r],a);if(i)return i}return""}function wn(e){let t=Be(e,2e3);return t&&vn(t)?t:null}function Wt(e){if(typeof e=="number")return Number.isFinite(e)?e:null;if(typeof e!="string"||!e.trim())return null;let t=Number(e);return Number.isFinite(t)?t:null}function _n(e,t){let a;try{a=JSON.parse(e)}catch(i){return{ok:!1,error:"json",message:i instanceof Error?i.message:""}}let r=a;return Tt(a)&&(r=t.map(i=>a[i]).find(Array.isArray)),Array.isArray(r)?{ok:!0,items:r.filter(Tt).slice(0,Wi),root:Tt(a)?a:{}}:{ok:!1,error:"shape",message:t.map(i=>`"${i}"`).join(", ")}}function Ki(e,t){let a=t.replace(/\[(\d+)\]/g,".$1").split(".").map(i=>i.trim()).filter(Boolean),r=e;for(let i of a.slice(0,32))if(Array.isArray(r)&&/^\d+$/.test(i)&&Number(i)<r.length)r=r[Number(i)];else if(Tt(r)&&Object.hasOwn(r,i))r=r[i];else return{ok:!1};return{ok:!0,value:r}}function Ji(e){return JSON.stringify(e===void 0?null:e,null,2)??"null"}var hn="http://www.w3.org/2000/svg",la=["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],ca=["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],Yi={copy:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]],check:[["path",{d:"M20 6 9 17l-5-5"}]],search:[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]],"chevron-up":[["path",{d:"m18 15-6-6-6 6"}]],"chevron-down":[["path",{d:"m6 9 6 6 6-6"}]],"chevron-right":[["path",{d:"m9 18 6-6-6-6"}]],wrap:[["path",{d:"m16 16-3 3 3 3"}],["path",{d:"M3 12h14.5a1 1 0 0 1 0 7H13"}],["path",{d:"M3 19h6"}],["path",{d:"M3 5h18"}]],download:[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]],"expand-all":[["path",{d:"m7 15 5 5 5-5"}],["path",{d:"m7 9 5-5 5 5"}]],"collapse-all":[["path",{d:"m7 20 5-5 5 5"}],["path",{d:"m7 4 5 5 5-5"}]],link:[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"}]],eye:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]],code:[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]],columns:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]],list:[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]],pencil:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]],"chevron-left":[["path",{d:"m15 18-6-6 6-6"}]],"chevrons-left":[["path",{d:"m11 17-5-5 5-5"}],["path",{d:"m18 17-5-5 5-5"}]],"chevrons-right":[["path",{d:"m6 17 5-5-5-5"}],["path",{d:"m13 17 5-5-5-5"}]],sort:[["path",{d:"m21 16-4 4-4-4"}],["path",{d:"M17 20V4"}],["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}]],"sort-up":[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]],"sort-down":[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]],table:[["path",{d:"M12 3v18"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}]],undo:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]],redo:[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]],maximize:[["path",{d:"M15 3h6v6"}],["path",{d:"m21 3-7 7"}],["path",{d:"m3 21 7-7"}],["path",{d:"M9 21H3v-6"}]],minimize:[["path",{d:"m14 10 7-7"}],["path",{d:"M20 10h-6V4"}],["path",{d:"m3 21 7-7"}],["path",{d:"M4 14h6v6"}]],swap:[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]],filter:[["path",{d:"M22 3H2l8 9.46V19l4 2v-8.54L22 3z"}]],keyboard:[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"}]],rows:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]],"sync-scroll":[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]],alert:[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]],close:[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],replay:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]],chart:[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"m19 9-5 5-4-4-3 3"}]],follow:[["path",{d:"M12 17V3"}],["path",{d:"m6 11 6 6 6-6"}],["path",{d:"M19 21H5"}]],terminal:[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]],folder:[["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]],"folder-open":[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]],file:[la,ca],"file-code":[la,ca,["path",{d:"m10 13-2 2 2 2"}],["path",{d:"m14 17 2-2-2-2"}]],"file-text":[la,ca,["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]],"file-image":[la,ca,["circle",{cx:"10",cy:"12",r:"2"}],["path",{d:"m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"}]],"file-data":[la,ca,["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"}]],lock:[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]],"eye-off":[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]],"status-circle":[["circle",{cx:"12",cy:"12",r:"9"}]],"status-running":[["path",{d:"M21 12a9 9 0 1 1-6.22-8.56"}]],"status-skipped":[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"m5.7 5.7 12.6 12.6"}]],"status-success":[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"m8.5 12 2.5 2.5 4.5-5"}]],"status-failure":[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]],plus:[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]],trash:[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}]],"dots-vertical":[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"12",cy:"5",r:"1"}],["circle",{cx:"12",cy:"19",r:"1"}]],upload:[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M12 3v12"}]],help:[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]],grip:[["circle",{cx:"9",cy:"5",r:"1"}],["circle",{cx:"9",cy:"12",r:"1"}],["circle",{cx:"9",cy:"19",r:"1"}],["circle",{cx:"15",cy:"5",r:"1"}],["circle",{cx:"15",cy:"12",r:"1"}],["circle",{cx:"15",cy:"19",r:"1"}]],calendar:[["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M16 2v4"}],["path",{d:"M8 2v4"}],["path",{d:"M3 10h18"}]],user:[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]],history:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]],"arrow-right":[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]],minus:[["path",{d:"M5 12h14"}]],refresh:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]],key:[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5"}]],"shield-check":[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]],"shield-alert":[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]],"arrow-up":[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]],star:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]],fork:[["circle",{cx:"12",cy:"18",r:"3"}],["circle",{cx:"6",cy:"6",r:"3"}],["circle",{cx:"18",cy:"6",r:"3"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"}],["path",{d:"M12 12v3"}]],issue:[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]],tag:[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"}],["circle",{cx:"7.5",cy:"7.5",r:".5"}]],scale:[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]]};function ht(e){let t=document.createElementNS(hn,"svg");t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2.1"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),t.setAttribute("aria-hidden","true"),t.setAttribute("focusable","false"),t.setAttribute("class","icon");for(let[a,r]of Yi[e]??[]){let i=document.createElementNS(hn,a);for(let[o,c]of Object.entries(r))i.setAttribute(o,c);t.append(i)}return t}var vr=new WeakMap,ja=null;function Zi(){return ja||typeof IntersectionObserver>"u"||(ja=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&An(t.target)},{rootMargin:"600px 0px"})),ja}function En(e,t){vr.set(e,t);let a=Zi();a?a.observe(e):An(e)}function An(e){let t=vr.get(e);t&&(vr.delete(e),ja?.unobserve(e),t())}var pn=200;function Je(e){let t=y("button",{class:"btn",part:`button${e.part?` ${e.part}`:""}`,attrs:{type:"button","aria-label":e.label,title:e.label,"aria-pressed":e.pressed===void 0?null:String(e.pressed),"data-focus-key":e.key},on:{click:e.onClick}});return t.append(ht(e.icon)),t}function Xi(e,t,a){let r=e.querySelector("svg");r&&(r.replaceWith(ht(a?"check":"alert")),e.classList.toggle("done",a),setTimeout(()=>{e.querySelector("svg")?.replaceWith(ht(t)),e.classList.remove("done")},1500))}var Qi=class{constructor(e,t,a=""){this.t=e,this.handlers=t,this.total=0,this.capped=!1,this.index=-1;let r=ha("search");this.input=y("input",{class:"search-input",part:"search-input",attrs:{id:r,type:"search",placeholder:e("searchPlaceholder"),"aria-label":e("search"),maxlength:pn,autocomplete:"off",spellcheck:"false",enterkeyhint:"search","data-focus-key":"search-input"}}),this.input.value=a.slice(0,pn),this.count=y("span",{class:"search-count",part:"search-count",attrs:{"aria-hidden":"true"}});let i=Je({icon:"chevron-up",label:e("searchPrevious"),onClick:()=>this.step(-1),key:"search-prev"}),o=Je({icon:"chevron-down",label:e("searchNext"),onClick:()=>this.step(1),key:"search-next"}),c=Je({icon:"close",label:e("searchClose"),onClick:()=>t.onClose(),key:"search-close"});this.element=y("div",{class:"search",part:"search",attrs:{role:"search"}},this.input,this.count,i,o,c);let u=Pi(()=>this.run(),150);this.input.addEventListener("input",u),this.input.addEventListener("keydown",h=>{h.key==="Enter"?(h.preventDefault(),u.cancel(),this.input.value!==this.lastQuery?this.run():this.step(h.shiftKey?-1:1)):h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),this.input.value?(this.input.value="",this.run()):t.onClose())}),this.lastQuery=void 0}run(){let e=this.input.value;this.lastQuery=e;let{total:t,capped:a}=this.handlers.run(e);this.total=t,this.capped=a,this.index=-1,t>0?this.step(1):this.updateCount(),this.handlers.onResult?.(e,t,a)}step(e){this.total&&(this.index=((this.index+e)%this.total+this.total)%this.total,this.handlers.go(this.index),this.updateCount())}updateCount(){if(!this.input.value)this.count.textContent="";else if(!this.total)this.count.textContent=this.t("searchNone");else{let e=this.capped?"searchCountCapped":"searchCount";this.count.textContent=this.t(e,{current:this.index+1,total:this.total})}}focus(){this.input.focus(),this.input.select()}};function kn({tabs:e,selected:t,label:a,onSelect:r,panelId:i}){let o=y("div",{class:"tabs",part:"tabs",attrs:{role:"tablist","aria-label":a}}),c=e.map(u=>{let h=u.id===t;return y("button",{class:"tab",part:h?"tab tab-active":"tab",attrs:{type:"button",role:"tab","aria-selected":String(h),"aria-controls":i,tabindex:h?"0":"-1","data-tab":u.id,"data-focus-key":`tab-${u.id}`},on:{click:()=>r(u.id)}},u.icon?ht(u.icon):null,u.label)});return o.append(...c),o.addEventListener("keydown",u=>{let h=c.findIndex(E=>E===u.target);if(h<0)return;let f=-1;u.key==="ArrowRight"?f=(h+1)%c.length:u.key==="ArrowLeft"?f=(h-1+c.length)%c.length:u.key==="Home"?f=0:u.key==="End"&&(f=c.length-1),!(f<0)&&(u.preventDefault(),r(e[f].id))}),o}function xr(e){return y("div",{class:"loader",part:"loading",attrs:{role:"status"}},es(),y("span",{class:"loader-label",text:e("loading")}))}var gn="http://www.w3.org/2000/svg";function es(){let e=document.createElementNS(gn,"svg");e.setAttribute("viewBox","0 0 120 120"),e.setAttribute("class","loader-mark"),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false");let t=[["rect",{class:"loader-frame",x:"12",y:"16",width:"96",height:"88",rx:"18"}],["path",{class:"loader-frame",d:"M12 42 L108 42"}],["circle",{class:"loader-dot",cx:"29",cy:"29",r:"5"}],["path",{class:"loader-v",d:"M42 60 L60 86 L78 60",pathLength:"100"}]];for(let[a,r]of t){let i=document.createElementNS(gn,a);for(let[o,c]of Object.entries(r))i.setAttribute(o,c);e.append(i)}return e}function ts(e,t){return y("div",{class:"message",part:"error",attrs:{role:"alert"}},ht("alert"),y("div",{},y("p",{class:"message-title",text:e}),t?y("p",{class:"message-detail",text:t}):null))}function Kt(e){return y("div",{class:"notice",part:"notice",attrs:{role:"note"}},ht("alert"),y("span",{text:e}))}function as(e){return y("div",{class:"empty",part:"empty",text:e("empty")})}var rs=`/*
 * Theme-independent tokens: typography, spacing, radius, motion.
 * Values: docs/DESIGN_SYSTEM.md \xA73, \xA74 and \xA77.
 * Each private \`--_\` variable reads the public \`--vt-\` variable first, so hosts can
 * override any token on the element or on an ancestor.
 */
:host {
  --_font-ui: var(
    --vt-font-ui,
    system-ui,
    -apple-system,
    'Segoe UI',
    'IBM Plex Sans',
    Roboto,
    sans-serif
  );
  --_font-mono: var(
    --vt-font-mono,
    'JetBrains Mono',
    ui-monospace,
    'Cascadia Code',
    'SF Mono',
    Menlo,
    Consolas,
    monospace
  );
  --_font-size: var(--vt-font-size, 14px);
  --_font-size-small: var(--vt-font-size-small, 12px);
  --_font-size-ui: var(--vt-font-size-ui, 13px);
  --_line-height: var(--vt-line-height, 1.6);
  --_space-1: var(--vt-space-1, 4px);
  --_space-2: var(--vt-space-2, 8px);
  --_space-3: var(--vt-space-3, 12px);
  --_space-4: var(--vt-space-4, 16px);
  --_space-5: var(--vt-space-5, 24px);
  --_space-6: var(--vt-space-6, 32px);
  --_space-7: var(--vt-space-7, 48px);
  --_space-8: var(--vt-space-8, 64px);
  --_radius-sm: var(--vt-radius-sm, 6px);
  --_radius: var(--vt-radius, 10px);
  --_radius-lg: var(--vt-radius-lg, 16px);
  --_radius-full: var(--vt-radius-full, 999px);
  --_header-height: var(--vt-header-height, 40px);
  --_tab-size: var(--vt-tab-size, 4);
  --_duration-fast: var(--vt-duration-fast, 120ms);
  --_duration: var(--vt-duration, 180ms);
  --_easing: var(--vt-easing, cubic-bezier(0.2, 0, 0, 1));
}

@media (prefers-reduced-motion: reduce) {
  :host {
    --_duration-fast: 0ms;
    --_duration: 0ms;
  }
}
`,ns=`/*
 * Shared component frame: container, header, toolbar, tabs, search, states.
 * Anatomy: docs/DESIGN_SYSTEM.md \xA76. Colors come only from theme tokens.
 */
:host {
  display: block;
  min-width: 0;
  margin-block: var(--vt-margin, 0);
}

:host([hidden]) {
  display: none;
}

[hidden] {
  display: none !important;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

.vt {
  /* Code areas: interface colors by default, replaced by a syntax theme when one is set. */
  --_code-bg: var(--_surface-sunken);
  --_code-bg-solid: var(--_surface-sunken);
  --_code-fg: var(--_fg);
  --_code-gutter: color-mix(in srgb, var(--_fg-muted) 70%, transparent);
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  color: var(--_fg);
  background: var(--_surface);
  border: 1px solid var(--_border);
  border-radius: var(--_radius);
  font-family: var(--_font-ui);
  font-size: var(--_font-size-ui);
  line-height: 1.4;
  text-align: start;
  -webkit-text-size-adjust: 100%;
}

/* Chrome always uses the UI font, even when the content inherits the page font. */
.header,
.search,
.notice,
.message,
.empty,
.more,
.toolbar,
.toc {
  font-family: var(--_font-ui);
  font-size: var(--_font-size-ui);
  line-height: 1.4;
}

/* ---------- Header ---------- */

.header {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: var(--_space-2);
  min-height: var(--_header-height);
  padding: 0 var(--_space-2) 0 var(--_space-3);
  border-bottom: 1px solid var(--_border);
  background: var(--_surface);
}

.dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: var(--_radius-full);
  background: var(--_accent);
}

.title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--_fg);
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.spacer {
  flex: 1 1 auto;
}

.badge {
  flex: none;
  padding: 2px 6px;
  border-radius: var(--_radius-sm);
  background: var(--_surface-sunken);
  color: var(--_fg-muted);
  font-size: var(--_font-size-small);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}

.vt {
  position: relative;
}

.toolbar {
  display: flex;
  flex: none;
  align-items: center;
  gap: 2px;
}

.toolbar.floating {
  position: absolute;
  top: var(--_space-2);
  right: var(--_space-2);
  z-index: 3;
  padding: 2px;
  border: 1px solid var(--_border);
  border-radius: var(--_radius-sm);
  background: var(--_surface);
  opacity: 0;
  transition: opacity var(--_duration-fast) var(--_easing);
}

.vt:hover .toolbar.floating,
.toolbar.floating:focus-within {
  opacity: 1;
}

@media (hover: none) {
  .toolbar.floating {
    opacity: 1;
  }
}

/* ---------- Buttons ---------- */

.btn {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--_radius-sm);
  background: transparent;
  color: var(--_fg-muted);
  font: inherit;
  cursor: pointer;
  transition:
    background-color var(--_duration-fast) var(--_easing),
    color var(--_duration-fast) var(--_easing);
}

.btn:hover {
  background: var(--_accent-soft);
  color: var(--_fg);
}

.btn[aria-pressed='true'] {
  background: var(--_accent-soft);
  color: var(--_accent-fg);
}

.btn.done {
  color: var(--_success);
}

.btn:disabled {
  opacity: 0.45;
  cursor: default;
  background: transparent;
}

.icon {
  width: 16px;
  height: 16px;
  pointer-events: none;
}

.text-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--_space-1);
  min-height: 28px;
  padding: 0 var(--_space-2);
  border: 1px solid var(--_border-strong);
  border-radius: var(--_radius-sm);
  background: var(--_surface);
  color: var(--_fg);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--_duration-fast) var(--_easing);
}

.text-btn:hover {
  background: var(--_accent-soft);
}

.text-btn.done {
  border-color: var(--_success);
  color: var(--_success);
}

.pathbar .text-btn {
  min-height: 24px;
  font-size: var(--_font-size-small);
}

:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 2px;
}

:focus:not(:focus-visible) {
  outline: none;
}

@media (pointer: coarse) {
  .btn {
    width: 44px;
    height: 44px;
  }

  .text-btn,
  .tab {
    min-height: 44px;
  }
}

/* ---------- Tabs (WAI-ARIA tabs pattern) ---------- */

.tabs {
  display: flex;
  align-self: stretch;
  align-items: stretch;
  gap: var(--_space-1);
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 var(--_space-2);
  border: 0;
  background: transparent;
  color: var(--_fg-muted);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--_duration-fast) var(--_easing);
}

.tab::after {
  content: '';
  position: absolute;
  right: var(--_space-2);
  bottom: -1px;
  left: var(--_space-2);
  height: 2px;
  border-radius: 2px;
  background: transparent;
  transition: background-color var(--_duration) var(--_easing);
}

.tab:hover {
  color: var(--_fg);
}

.tab[aria-selected='true'] {
  color: var(--_fg);
}

.tab[aria-selected='true']::after {
  background: var(--_accent);
}

.tab:focus-visible {
  outline-offset: -2px;
}

.tab .icon {
  width: 14px;
  height: 14px;
}

/* ---------- Search ---------- */

.search {
  display: flex;
  align-items: center;
  gap: var(--_space-1);
  padding: var(--_space-2) var(--_space-2) var(--_space-2) var(--_space-3);
  border-bottom: 1px solid var(--_border);
  background: var(--_surface);
}

.search-input {
  flex: 1 1 auto;
  min-width: 0;
  height: 28px;
  padding: 0 var(--_space-2);
  border: 1px solid var(--_border-strong);
  border-radius: var(--_radius-sm);
  background: var(--_surface-sunken);
  color: var(--_fg);
  font: inherit;
}

.search-input::placeholder {
  color: var(--_fg-muted);
  opacity: 1;
}

.search-input:focus-visible {
  outline-offset: 0;
  border-color: var(--_accent);
}

.search-count {
  flex: none;
  min-width: 5ch;
  color: var(--_fg-muted);
  font-variant-numeric: tabular-nums;
  text-align: end;
  white-space: nowrap;
}

mark.match {
  border-radius: 2px;
  background: var(--_highlight);
  color: inherit;
}

mark.match.current {
  background: var(--_highlight-current);
  box-shadow: 0 0 0 1px var(--_warning);
}

/* ---------- Body ---------- */

.body {
  position: relative;
  min-width: 0;
  max-height: var(--_max-height, none);
  overflow: auto;
  background: var(--_code-bg);
  /*
   * Without a height limit the page must keep scrolling: a body that only scrolls
   * sideways (long lines) would otherwise swallow vertical wheel and touch scrolling.
   */
  overscroll-behavior: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--_border-strong) transparent;
}

:host([max-height]) .body,
.vt[data-fullscreen] .body {
  overscroll-behavior: contain;
}

.body:focus-visible {
  outline-offset: -2px;
}

/* ---------- States ---------- */

.notice {
  display: flex;
  align-items: center;
  gap: var(--_space-2);
  padding: var(--_space-2) var(--_space-3);
  border-bottom: 1px solid var(--_border);
  background: var(--_surface);
  color: var(--_fg-muted);
  font-size: var(--_font-size-small);
}

.notice .icon {
  flex: none;
  width: 14px;
  height: 14px;
  color: var(--_warning);
}

.message {
  display: flex;
  align-items: flex-start;
  gap: var(--_space-2);
  padding: var(--_space-4);
  background: var(--_surface);
  overflow-wrap: anywhere;
}

.message .icon {
  flex: none;
  margin-top: 1px;
  color: var(--_danger);
}

.message-title {
  margin: 0;
  color: var(--_danger);
  font-weight: 600;
}

.message-detail {
  margin: var(--_space-1) 0 0;
  color: var(--_fg-muted);
}

.empty {
  padding: var(--_space-5) var(--_space-4);
  color: var(--_fg-muted);
  text-align: center;
}

.loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--_space-3);
  min-height: 140px;
  padding: var(--_space-5);
  color: var(--_fg-muted);
  /* Fast loads show nothing: the loader only appears after a short delay. */
  opacity: 0;
  animation: vt-loader-in var(--_duration) var(--_easing) 300ms forwards;
}

.loader-mark {
  width: 44px;
  height: 44px;
  overflow: visible;
}

.loader-frame {
  fill: none;
  stroke: currentColor;
  stroke-width: 9;
}

.loader-dot {
  fill: var(--_accent);
  transform-origin: 29px 29px;
  animation: vt-loader-dot 1.4s var(--_easing) infinite;
}

.loader-v {
  fill: none;
  stroke: var(--_accent);
  stroke-width: 11;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 100;
  animation: vt-loader-v 1.4s var(--_easing) infinite;
}

.loader-label {
  font-size: var(--_font-size-small);
}

@keyframes vt-loader-in {
  to {
    opacity: 1;
  }
}

@keyframes vt-loader-v {
  0% {
    stroke-dashoffset: 100;
  }
  45%,
  70% {
    stroke-dashoffset: 0;
  }
  100% {
    stroke-dashoffset: -100;
  }
}

@keyframes vt-loader-dot {
  0%,
  100% {
    opacity: 0.35;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loader {
    animation-duration: 0ms;
  }

  .loader-v,
  .loader-dot {
    animation: none;
    stroke-dashoffset: 0;
    opacity: 1;
  }
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* ---------- Full screen ---------- */

:host(:fullscreen) {
  display: block;
  width: 100%;
  height: 100%;
}

.vt[data-fullscreen] {
  height: 100%;
  border-radius: 0;
  border-width: 0;
}

/* Window mode: used where the Fullscreen API is not available. */
.vt[data-fullscreen='window'] {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  height: auto;
}

.vt[data-fullscreen] > .panel,
.vt[data-fullscreen] > .body {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
}

.vt[data-fullscreen] .body {
  flex: 1 1 auto;
  max-height: none;
}

.vt[data-fullscreen] .panel.split {
  display: grid;
  grid-template-rows: minmax(0, 1fr);
}

.vt[data-fullscreen] .panel.split:is([data-preview='top'], [data-preview='bottom']) {
  grid-template-rows: minmax(0, 1fr) minmax(0, 1fr);
}

.vt[data-fullscreen] .panel.split > .body {
  height: auto;
  min-height: 0;
}
`,fn=new Map;function La(e){let t=fn.get(e);return t||(t=new CSSStyleSheet,t.replaceSync(e),fn.set(e,t)),t}var is=Object.freeze(["variant","theme","src","allow-remote","max-height","copy","search","download","header","dot","title","label","lang-ui","mode","edit-toggle","placeholder","syntax-theme","syntax-theme-dark","badge","history","fullscreen","status","json","json-src","json-path"]);function ss(e){return e instanceof HTMLTemplateElement?e.content.textContent??"":e.textContent??""}var za=class extends HTMLElement{static type="base";static componentAttributes=[];static presets={simple:{},full:{}};static allowEmpty=!1;static keepCarriageReturns=!1;static dataAttributes=[];static fromData(e){return typeof e=="string"?e:Ji(e)}static upgradeProperties=["content"];static styles=[];static get observedAttributes(){return[...is,...this.componentAttributes]}constructor(){super(),this.root=this.attachShadow({mode:"open"}),this.frame=y("div",{class:"vt",part:"container"}),this.syntaxTheme=null,this.updateSheets(null),this.live=y("div",{class:"sr-only",attrs:{"aria-live":"polite","aria-atomic":"true"}}),this.root.append(this.frame,this.live),this._content=void 0,this._data=void 0,this._fromJson=!1,this._dataAttributes=new Set,this.text=null,this.error=null,this.loading=!1,this.searchOpen=!1,this.searchQuery="",this.searchBar=null,this.t=mr("en"),this._loadToken=0,this._abort=null,this._renderQueued=!1,this._readyPending=!1,this._cleanups=[],this._observer=null,this._connected=!1,this.modeState=null,this.editHistory=null,this._historyCleanup=null,this._escapeFullscreen=null}get content(){return this.text??""}set content(e){let t=e==null?void 0:String(e);t!==void 0&&t===this._content&&t===this.text||(this._content=t,this._fromJson=!1,this._connected&&this.reload())}get data(){return this._data}set data(e){this._fromJson=!1,this.applyData(e)}applyData(e){this._data=e;let t=this.constructor,a;try{a=t.fromData(e)}catch(o){this._content="",this.setError(new ye("jsonUnusable",{},o));return}let{content:r,attributes:i={}}=typeof a=="string"?{content:a}:a;this.applyDataAttributes(i),this._content=r,this._connected&&this.setText(r)}applyDataAttributes(e){let t=this.constructor.dataAttributes,a=this._dataAttributes;this._dataAttributes=new Set;for(let[r,i]of Object.entries(e)){if(!t.includes(r)||i===null||i===void 0||this.hasAttribute(r)&&!a.has(r))continue;let o=i===!0?"":i===!1?"false":String(i).slice(0,2e3);this.getAttribute(r)!==o&&this.setAttribute(r,o),this._dataAttributes.add(r)}for(let r of a)this._dataAttributes.has(r)||this.removeAttribute(r)}loadJson(){let e=this.getAttribute("json-src")?.trim(),t=this.getAttribute("json"),a=this.querySelector(":scope > script[data-json], :scope > template[data-json]");if(!e&&t===null&&!a)return this._fromJson&&(this._fromJson=!1,this._content=void 0),!1;let r=++this._loadToken;if(this._abort?.abort(),this._abort=null,!e)return this.useJson(t??ss(a)),!0;let i=de();this.loading=!0,this.error=null,this.requestRender();let o=new AbortController;return this._abort=o,dn(e,{allowRemote:ut(this.getAttribute("allow-remote"))===!0,maxSize:i.maxSize,timeout:i.fetchTimeout,signal:o.signal}).then(c=>r===this._loadToken&&this.useJson(c),c=>r===this._loadToken&&!un(c)&&this.setError(c)),!0}useJson(e){this.loading=!1;let t;try{Da(e,de().maxSize),t=JSON.parse(e)}catch(r){this.setError(r instanceof ye?r:new ye("jsonInvalid",{message:r instanceof Error?r.message:""},r));return}let a=this.getAttribute("json-path")?.trim();if(a){let r=Ki(t,a);if(!r.ok){this.setError(new ye("jsonPathMissing",{path:a.slice(0,100)}));return}t=r.value}this._fromJson=!0,this.applyData(t)}upgradeProperty(e){if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}}connectedCallback(){for(let t of new Set([...this.constructor.upgradeProperties,"data"]))this.upgradeProperty(t);this._cleanups.push(Hr(t=>t.has("maxSize")?this.reload():this.requestRender()),Jr(()=>this.applyTheme()),Wr(()=>this.requestRender())),this._observer=new MutationObserver(()=>{(this._content===void 0||this._fromJson)&&!this.hasAttribute("src")&&this.reload()}),this._observer.observe(this,{childList:!0,characterData:!0,subtree:!0});let e=()=>{document.fullscreenElement===this?this.setFullscreen("native"):this.frame.dataset.fullscreen==="native"&&this.setFullscreen(null)};document.addEventListener("fullscreenchange",e),this._cleanups.push(()=>document.removeEventListener("fullscreenchange",e)),this._connected=!0,this.reload()}disconnectedCallback(){this._connected=!1;for(let e of this._cleanups.splice(0))e();this._observer?.disconnect(),this._observer=null,this._abort?.abort(),this._abort=null}attributeChangedCallback(e,t,a){t===a||!this.isConnected||(e==="mode"&&(this.modeState=null),["src","allow-remote","json","json-src","json-path"].includes(e)?this.reload():e==="theme"?this.applyTheme():this.requestRender())}reload(){if((this._content===void 0||this._fromJson)&&this.loadJson())return;let e=++this._loadToken;this._abort?.abort(),this._abort=null;let t=de(),a=this.getAttribute("src");if(this._content!==void 0)this.setText(this._content);else if(a!==null&&a.trim()!==""){this.loading=!0,this.error=null,this.requestRender();let r=new AbortController;this._abort=r,dn(a,{allowRemote:ut(this.getAttribute("allow-remote"))===!0,maxSize:t.maxSize,timeout:t.fetchTimeout,signal:r.signal}).then(i=>e===this._loadToken&&this.setText(i),i=>e===this._loadToken&&!un(i)&&this.setError(i))}else this.setText(this.readInline()??"")}setText(e){this.loading=!1,this.editHistory=null;try{Da(e,de().maxSize)}catch(a){this.setError(a);return}let t=this.constructor;this.text=e.replace(t.keepCarriageReturns?/\r\n/g:/\r\n?/g,`
`),this.error=null,this.contentChanged(),this._readyPending=!0,this.requestRender()}setError(e){this.loading=!1,this._readyPending=!1,this.error=e,this.text=null,this.contentChanged(),this.requestRender();let{title:t,detail:a}=this.describeError(e);xe(this,ge.ERROR,{message:a||t,cause:e})}describeError(e){let t=this.t;if(e instanceof ye){let a={...e.params};for(let r of["size","limit"])typeof a[r]=="number"&&(a[r]=oa(Number(a[r]),this.locale));return{title:t("errorTitle"),detail:t(e.code,a)}}return{title:t("errorTitle"),detail:e instanceof Error?e.message:String(e)}}get editing(){return(this.modeState??da(this.getAttribute("mode"),["view","edit"],"view"))==="edit"}edited(e){this.text=e,this._content=e,this.contentEdited(e),xe(this,ge.INPUT,{value:e})}contentEdited(e){}historyButtons(e){if(this.editHistory=e.history,ut(this.getAttribute("history"))===!1)return[];let t=Je({icon:"undo",label:this.t("undo"),key:"undo",part:"undo-button",onClick:()=>e.undo()}),a=Je({icon:"redo",label:this.t("redo"),key:"redo",part:"redo-button",onClick:()=>e.redo()}),r=()=>{t.disabled=!e.history.canUndo,a.disabled=!e.history.canRedo};return r(),this._historyCleanup?.(),this._historyCleanup=e.history.subscribe(r),[t,a]}fullscreenButton(){if(!this.feature("fullscreen"))return null;let e=!!this.frame.dataset.fullscreen;return Je({icon:e?"minimize":"maximize",label:this.t(e?"exitFullscreen":"fullscreen"),key:"fullscreen",part:"fullscreen-button",pressed:e,onClick:()=>this.toggleFullscreen()})}async toggleFullscreen(){let e=this.frame.dataset.fullscreen;if(e==="native"){await document.exitFullscreen?.().catch(()=>{});return}if(e==="window"){this.setFullscreen(null);return}if(document.fullscreenEnabled&&this.requestFullscreen)try{await this.requestFullscreen({navigationUI:"hide"});return}catch{}this.setFullscreen("window")}setFullscreen(e){e?this.frame.dataset.fullscreen=e:delete this.frame.dataset.fullscreen,e==="window"?(this._escapeFullscreen=t=>{t.key==="Escape"&&!t.defaultPrevented&&this.setFullscreen(null)},this.frame.addEventListener("keydown",this._escapeFullscreen)):this._escapeFullscreen&&(this.frame.removeEventListener("keydown",this._escapeFullscreen),this._escapeFullscreen=null),this.render(),this.root.querySelector('[data-focus-key="fullscreen"]')?.focus(),xe(this,ge.FULLSCREEN_CHANGE,{fullscreen:!!e})}editToggleButton(){return this.feature("edit-toggle")?Je({icon:this.editing?"eye":"pencil",label:this.t(this.editing?"stopEditing":"edit"),key:"edit-toggle",part:"edit-button",pressed:this.editing,onClick:()=>{this.modeState=this.editing?"view":"edit",this.render(),xe(this,ge.MODE_CHANGE,{mode:this.modeState}),this.modeState==="edit"&&this.root.querySelector(".editor-input")?.focus()}}):null}readInline(){return Ui(this)}contentChanged(){}get variant(){return da(this.getAttribute("variant"),["simple","full"],"simple")}feature(e){let t=ut(this.getAttribute(e));return t!==null?t:this.constructor.presets[this.variant][e]??!1}get locale(){let e=this.getAttribute("lang-ui")?.trim();return e&&/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(e)?e:de().lang}get heading(){return Li(this.getAttribute("label")??this.getAttribute("title"))}requestRender(){this._renderQueued||(this._renderQueued=!0,queueMicrotask(()=>{this._renderQueued=!1,this.isConnected&&this.render()}))}applyTheme(){let e=Yr(this.getAttribute("theme"));this.frame.dataset.theme=e,this.applySyntaxTheme(Ma(e)?.colorScheme==="dark")}applySyntaxTheme(e){let t=de(),a=e&&this.getAttribute("syntax-theme-dark")||this.getAttribute("syntax-theme")||e&&t.syntaxThemeDark||t.syntaxTheme,r=nn(a);if(this.syntaxTheme=r,!r){this.updateSheets(null);return}let i=sn(r);if(i){this.updateSheets(i);return}on(r).then(o=>{o&&this.syntaxTheme===r&&this.updateSheets(o)})}updateSheets(e){let t=this.constructor.styles.map(La),a=[La(rs),kt,La(ns),...t];this.frame.toggleAttribute("data-syntax-theme",!!e),this.root.adoptedStyleSheets=e?[...a.filter(r=>r!==La(ua)),e]:a}render(){let e=this.activeFocusKey(),t=this.root.activeElement,a=t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement?[t.selectionStart,t.selectionEnd]:null;this.t=mr(this.locale),this.applyTheme();let r=Mi(this.getAttribute("max-height"));if(r?this.frame.style.setProperty("--_max-height",r):this.frame.style.removeProperty("--_max-height"),this.searchBar=null,this.frame.replaceChildren(),this.loading){this.frame.append(...this.chrome(null),y("div",{class:"body",part:"body"},xr(this.t))),this.frame.setAttribute("aria-busy","true");return}if(this.frame.removeAttribute("aria-busy"),this.error){let{title:o,detail:c}=this.describeError(this.error);this.frame.append(...this.chrome(null),ts(o,c));return}if(!this.text&&!this.editing&&!this.constructor.allowEmpty)this.frame.append(...this.chrome(null),as(this.t));else{this.renderContent(this.frame);let o=this.searchBar;this.searchOpen&&this.searchQuery&&o?.run()}this.restoreFocus(e);let i=this.root.activeElement;if(a&&(i instanceof HTMLTextAreaElement||i instanceof HTMLInputElement)&&a[0]!==null)try{i.setSelectionRange(a[0],a[1])}catch{}this._readyPending&&(this._readyPending=!1,xe(this,ge.READY,{type:this.constructor.type}))}renderContent(e){throw new Error("renderContent() must be implemented.")}chrome(e){let t=(e?.actions??[]).filter(o=>o!==null),a=t.length?y("div",{class:"toolbar",part:"toolbar",attrs:{role:"toolbar","aria-label":this.t("actions")}},...t):null;if(!this.feature("header"))return a?.classList.add("floating"),[a,e?.tabs??null,this.searchBar?.element??null].filter(o=>o!==null);let r=this.heading,i=y("div",{class:"header",part:"header"},this.feature("dot")?y("span",{class:"dot",part:"status-dot",attrs:{"aria-hidden":"true"}}):null,r?y("span",{class:"title",part:"title",text:r,attrs:{title:r}}):null,e?.tabs??null,r?null:y("span",{class:"spacer"}),e?.badge&&ut(this.getAttribute("badge"))!==!1?y("span",{class:"badge",part:"badge",text:e.badge}):null);return a&&i.append(a),this.searchBar?[i,this.searchBar.element]:[i]}copyButton(e,t=this.t("copy"),a="copy"){let r=Je({icon:"copy",label:t,key:a,part:"copy-button",onClick:async()=>{let i=e(),o=await ln(i,this.root);Xi(r,"copy",o),this.announce(this.t(o?"copied":"copyFailed")),o&&xe(this,ge.COPY,{text:i})}});return r}copyTextButton(e,t,a){let r=y("button",{class:"text-btn",part:"copy-button",text:t,attrs:{type:"button","data-focus-key":a},on:{click:async()=>{let i=e(),o=await ln(i,this.root);r.textContent=this.t(o?"copied":"copyFailed"),r.classList.toggle("done",o),setTimeout(()=>{r.textContent=t,r.classList.remove("done")},1500),this.announce(this.t(o?"copied":"copyFailed")),o&&xe(this,ge.COPY,{text:i})}}});return r}downloadName(e){let t=this.getAttribute("download"),a=t&&ut(t)!==!1&&!/^(?:true|on|yes)$/i.test(t.trim())?t:null,r=/\.[a-z0-9]{1,10}$/i.test(this.heading)?this.heading:null;return ji(a??r,e)}downloadButton(e,t,a){return Je({icon:"download",label:this.t("download"),key:"download",part:"download-button",onClick:()=>Ii(e(),t,a)})}searchButton(e){return this.feature("search")?(this.searchOpen&&(this.searchBar=new Qi(this.t,{run:t=>(this.searchQuery=t,e.run(t)),go:t=>e.go(t),onResult:(t,a,r)=>{t&&this.announce(a?this.t("searchResults",{total:r?`${a}+`:a}):this.t("searchNone")),xe(this,ge.SEARCH,{query:t,matches:a})},onClose:()=>{e.clear(),this.searchOpen=!1,this.searchQuery="",this.render(),this.root.querySelector('[data-focus-key="search"]')?.focus()}},this.searchQuery)),Je({icon:"search",label:this.t("search"),key:"search",part:"search-button",pressed:this.searchOpen,onClick:()=>{this.searchOpen=!this.searchOpen,this.searchOpen||(this.searchQuery=""),this.render(),this.searchOpen&&this.searchBar?.focus()}})):null}announce(e){this.live.textContent="",setTimeout(()=>{this.live.textContent=e},50)}activeFocusKey(){let e=this.root.activeElement;return e instanceof HTMLElement?e.dataset.focusKey??null:null}restoreFocus(e){if(!e)return;let t=this.root.querySelector(`[data-focus-key="${CSS.escape(e)}"]`);t instanceof HTMLElement&&t.focus({preventScroll:!0})}};/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var os=Fr((e,t)=>{function a(s){return s instanceof Map?s.clear=s.delete=s.set=function(){throw new Error("map is read-only")}:s instanceof Set&&(s.add=s.clear=s.delete=function(){throw new Error("set is read-only")}),Object.freeze(s),Object.getOwnPropertyNames(s).forEach(g=>{let x=s[g],j=typeof x;(j==="object"||j==="function")&&!Object.isFrozen(x)&&a(x)}),s}var r=class{constructor(s){s.data===void 0&&(s.data={}),this.data=s.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function i(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")}function o(s,...g){let x=Object.create(null);for(let j in s)x[j]=s[j];return g.forEach(function(j){for(let X in j)x[X]=j[X]}),x}var c="</span>",u=s=>!!s.scope,h=(s,{prefix:g})=>{if(s.startsWith("language:"))return s.replace("language:","language-");if(s.includes(".")){let x=s.split(".");return[`${g}${x.shift()}`,...x.map((j,X)=>`${j}${"_".repeat(X+1)}`)].join(" ")}return`${g}${s}`},f=class{constructor(s,g){this.buffer="",this.classPrefix=g.classPrefix,s.walk(this)}addText(s){this.buffer+=i(s)}openNode(s){if(!u(s))return;let g=h(s.scope,{prefix:this.classPrefix});this.span(g)}closeNode(s){u(s)&&(this.buffer+=c)}value(){return this.buffer}span(s){this.buffer+=`<span class="${s}">`}},E=(s={})=>{let g={children:[]};return Object.assign(g,s),g},O=class qn{constructor(){this.rootNode=E(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(g){this.top.children.push(g)}openNode(g){let x=E({scope:g});this.add(x),this.stack.push(x)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(g){return this.constructor._walk(g,this.rootNode)}static _walk(g,x){return typeof x=="string"?g.addText(x):x.children&&(g.openNode(x),x.children.forEach(j=>this._walk(g,j)),g.closeNode(x)),g}static _collapse(g){typeof g!="string"&&g.children&&(g.children.every(x=>typeof x=="string")?g.children=[g.children.join("")]:g.children.forEach(x=>{qn._collapse(x)}))}},_=class extends O{constructor(s){super(),this.options=s}addText(s){s!==""&&this.add(s)}startScope(s){this.openNode(s)}endScope(){this.closeNode()}__addSublanguage(s,g){let x=s.root;g&&(x.scope=`language:${g}`),this.add(x)}toHTML(){return new f(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function L(s){return s?typeof s=="string"?s:s.source:null}function A(s){return B("(?=",s,")")}function P(s){return B("(?:",s,")*")}function R(s){return B("(?:",s,")?")}function B(...s){return s.map(g=>L(g)).join("")}function H(s){let g=s[s.length-1];return typeof g=="object"&&g.constructor===Object?(s.splice(s.length-1,1),g):{}}function G(...s){return"("+(H(s).capture?"":"?:")+s.map(g=>L(g)).join("|")+")"}function Z(s){return new RegExp(s.toString()+"|").exec("").length-1}function se(s,g){let x=s&&s.exec(g);return x&&x.index===0}var st=new RegExp(G(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function oe(s,{joinWith:g}){let x=0;return s.map(j=>{x+=1;let X=x,J=L(j),w="";for(;J.length>0;){let b=st.exec(J);if(!b){w+=J;break}w+=J.substring(0,b.index),J=J.substring(b.index+b[0].length),b[0][0]==="\\"&&b[1]?w+="\\"+String(Number(b[1])+X):(w+=b[0],(b[0]==="("||/^\(\?[<']/.test(b[0]))&&x++)}return w}).map(j=>`(${j})`).join(g)}var Ye=/\b\B/,ft="[a-zA-Z]\\w*",Ze="[a-zA-Z_]\\w*",le="\\b\\d+(\\.\\d+)?",Ce="(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",ot="\\b(0b[01]+)",Ot="!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",$e=(s={})=>{let g=/^#![ ]*\//;return s.binary&&(s.begin=B(g,/.*\b/,s.binary,/\b.*/)),o({scope:"meta",begin:g,end:/$/,relevance:0,"on:begin":(x,j)=>{x.index!==0&&j.ignoreMatch()}},s)},Fe={begin:"\\\\[\\s\\S]",relevance:0},ne={scope:"string",begin:"'",end:"'",illegal:"\\n",contains:[Fe]},Ue={scope:"string",begin:'"',end:'"',illegal:"\\n",contains:[Fe]},Xe={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},Se=function(s,g,x={}){let j=o({scope:"comment",begin:s,end:g,contains:[]},x);j.contains.push({scope:"doctag",begin:"[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let X=G("I","a","is","so","us","to","at","if","in","it","on",/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return j.contains.push({begin:B(/[ ]+/,"(",X,/[.]?[:]?([.][ ]|[ ])/,"){3}")}),j},Qe=Se("//","$"),mt=Se("/\\*","\\*/"),Va=Se("#","$"),Wa={scope:"number",begin:le,relevance:0},Ka={scope:"number",begin:Ce,relevance:0},V={scope:"number",begin:ot,relevance:0},Ja={scope:"regexp",begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[Fe,{begin:/\[/,end:/\]/,relevance:0,contains:[Fe]}]},Ya={scope:"title",begin:ft,relevance:0},Za={scope:"title",begin:Ze,relevance:0},Xa={begin:"\\.\\s*"+Ze,relevance:0},Qa=function(s){return Object.assign(s,{"on:begin":(g,x)=>{x.data._beginMatch=g[1]},"on:end":(g,x)=>{x.data._beginMatch!==g[1]&&x.ignoreMatch()}})},Rt=Object.freeze({__proto__:null,APOS_STRING_MODE:ne,BACKSLASH_ESCAPE:Fe,BINARY_NUMBER_MODE:V,BINARY_NUMBER_RE:ot,COMMENT:Se,C_BLOCK_COMMENT_MODE:mt,C_LINE_COMMENT_MODE:Qe,C_NUMBER_MODE:Ka,C_NUMBER_RE:Ce,END_SAME_AS_BEGIN:Qa,HASH_COMMENT_MODE:Va,IDENT_RE:ft,MATCH_NOTHING_RE:Ye,METHOD_GUARD:Xa,NUMBER_MODE:Wa,NUMBER_RE:le,PHRASAL_WORDS_MODE:Xe,QUOTE_STRING_MODE:Ue,REGEXP_MODE:Ja,RE_STARTERS_RE:Ot,SHEBANG:$e,TITLE_MODE:Ya,UNDERSCORE_IDENT_RE:Ze,UNDERSCORE_TITLE_MODE:Za});function va(s,g){s.input[s.index-1]==="."&&g.ignoreMatch()}function er(s,g){s.className!==void 0&&(s.scope=s.className,delete s.className)}function ya(s,g){g&&s.beginKeywords&&(s.begin="\\b("+s.beginKeywords.split(" ").join("|")+")(?!\\.)(?=\\b|\\s)",s.__beforeBegin=va,s.keywords=s.keywords||s.beginKeywords,delete s.beginKeywords,s.relevance===void 0&&(s.relevance=0))}function W(s,g){Array.isArray(s.illegal)&&(s.illegal=G(...s.illegal))}function Xt(s,g){if(s.match){if(s.begin||s.end)throw new Error("begin & end are not supported with match");s.begin=s.match,delete s.match}}function K(s,g){s.relevance===void 0&&(s.relevance=1)}var Qt=(s,g)=>{if(!s.beforeMatch)return;if(s.starts)throw new Error("beforeMatch cannot be used with starts");let x=Object.assign({},s);Object.keys(s).forEach(j=>{delete s[j]}),s.keywords=x.keywords,s.begin=B(x.beforeMatch,A(x.begin)),s.starts={relevance:0,contains:[Object.assign(x,{endsParent:!0})]},s.relevance=0,delete x.beforeMatch},Oe=["of","and","for","in","not","or","if","then","parent","list","value"],bt="keyword";function ea(s,g,x=bt){let j=Object.create(null);return typeof s=="string"?X(x,s.split(" ")):Array.isArray(s)?X(x,s):Object.keys(s).forEach(function(J){Object.assign(j,ea(s[J],g,J))}),j;function X(J,w){g&&(w=w.map(b=>b.toLowerCase())),w.forEach(function(b){let T=b.split("|");j[T[0]]=[J,He(T[0],T[1])]})}}function He(s,g){return g?Number(g):xa(s)?0:1}function xa(s){return Oe.includes(s.toLowerCase())}var Mt={},qe=s=>{console.error(s)},Lt=(s,...g)=>{console.log(`WARN: ${s}`,...g)},be=(s,g)=>{Mt[`${s}/${g}`]||(console.log(`Deprecated as of ${s}. ${g}`),Mt[`${s}/${g}`]=!0)},Re=new Error;function Ge(s,g,{key:x}){let j=0,X=s[x],J={},w={};for(let b=1;b<=g.length;b++)w[b+j]=X[b],J[b+j]=!0,j+=Z(g[b-1]);s[x]=w,s[x]._emit=J,s[x]._multi=!0}function ta(s){if(Array.isArray(s.begin)){if(s.skip||s.excludeBegin||s.returnBegin)throw qe("skip, excludeBegin, returnBegin not compatible with beginScope: {}"),Re;if(typeof s.beginScope!="object"||s.beginScope===null)throw qe("beginScope must be object"),Re;Ge(s,s.begin,{key:"beginScope"}),s.begin=oe(s.begin,{joinWith:""})}}function jt(s){if(Array.isArray(s.end)){if(s.skip||s.excludeEnd||s.returnEnd)throw qe("skip, excludeEnd, returnEnd not compatible with endScope: {}"),Re;if(typeof s.endScope!="object"||s.endScope===null)throw qe("endScope must be object"),Re;Ge(s,s.end,{key:"endScope"}),s.end=oe(s.end,{joinWith:""})}}function Dt(s){s.scope&&typeof s.scope=="object"&&s.scope!==null&&(s.beginScope=s.scope,delete s.scope)}function aa(s){Dt(s),typeof s.beginScope=="string"&&(s.beginScope={_wrap:s.beginScope}),typeof s.endScope=="string"&&(s.endScope={_wrap:s.endScope}),ta(s),jt(s)}function lt(s){function g(w,b){return new RegExp(L(w),"m"+(s.case_insensitive?"i":"")+(s.unicodeRegex?"u":"")+(b?"g":""))}class x{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(b,T){T.position=this.position++,this.matchIndexes[this.matchAt]=T,this.regexes.push([T,b]),this.matchAt+=Z(b)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let b=this.regexes.map(T=>T[1]);this.matcherRe=g(oe(b,{joinWith:"|"}),!0),this.lastIndex=0}exec(b){this.matcherRe.lastIndex=this.lastIndex;let T=this.matcherRe.exec(b);if(!T)return null;let ae=T.findIndex((yt,$t)=>$t>0&&yt!==void 0),Q=this.matchIndexes[ae];return T.splice(0,ae),Object.assign(T,Q)}}class j{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(b){if(this.multiRegexes[b])return this.multiRegexes[b];let T=new x;return this.rules.slice(b).forEach(([ae,Q])=>T.addRule(ae,Q)),T.compile(),this.multiRegexes[b]=T,T}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(b,T){this.rules.push([b,T]),T.type==="begin"&&this.count++}exec(b){let T=this.getMatcher(this.regexIndex);T.lastIndex=this.lastIndex;let ae=T.exec(b);if(this.resumingScanAtSamePosition()&&!(ae&&ae.index===this.lastIndex)){let Q=this.getMatcher(0);Q.lastIndex=this.lastIndex+1,ae=Q.exec(b)}return ae&&(this.regexIndex+=ae.position+1,this.regexIndex===this.count&&this.considerAll()),ae}}function X(w){let b=new j;return w.contains.forEach(T=>b.addRule(T.begin,{rule:T,type:"begin"})),w.terminatorEnd&&b.addRule(w.terminatorEnd,{type:"end"}),w.illegal&&b.addRule(w.illegal,{type:"illegal"}),b}function J(w,b){let T=w;if(w.isCompiled)return T;[er,Xt,aa,Qt].forEach(Q=>Q(w,b)),s.compilerExtensions.forEach(Q=>Q(w,b)),w.__beforeBegin=null,[ya,W,K].forEach(Q=>Q(w,b)),w.isCompiled=!0;let ae=null;return typeof w.keywords=="object"&&w.keywords.$pattern&&(w.keywords=Object.assign({},w.keywords),ae=w.keywords.$pattern,delete w.keywords.$pattern),ae=ae||/\w+/,w.keywords&&(w.keywords=ea(w.keywords,s.case_insensitive)),T.keywordPatternRe=g(ae,!0),b&&(w.begin||(w.begin=/\B|\b/),T.beginRe=g(T.begin),!w.end&&!w.endsWithParent&&(w.end=/\B|\b/),w.end&&(T.endRe=g(T.end)),T.terminatorEnd=L(T.end)||"",w.endsWithParent&&b.terminatorEnd&&(T.terminatorEnd+=(w.end?"|":"")+b.terminatorEnd)),w.illegal&&(T.illegalRe=g(w.illegal)),w.contains||(w.contains=[]),w.contains=[].concat(...w.contains.map(function(Q){return It(Q==="self"?w:Q)})),w.contains.forEach(function(Q){J(Q,T)}),w.starts&&J(w.starts,b),T.matcher=X(T),T}if(s.compilerExtensions||(s.compilerExtensions=[]),s.contains&&s.contains.includes("self"))throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return s.classNameAliases=o(s.classNameAliases||{}),J(s)}function vt(s){return s?s.endsWithParent||vt(s.starts):!1}function It(s){return s.variants&&!s.cachedVariants&&(s.cachedVariants=s.variants.map(function(g){return o(s,{variants:null},g)})),s.cachedVariants?s.cachedVariants:vt(s)?o(s,{starts:s.starts?o(s.starts):null}):Object.isFrozen(s)?o(s):s}var wa="11.12.0",_a=class extends Error{constructor(s,g){super(s),this.name="HTMLInjectionError",this.html=g}},zt=i,Pt=o,Bt=Symbol("nomatch"),et=7,tt=function(s){let g=Object.create(null),x=Object.create(null),j=[],X=!0,J="Could not find the language '{}', did you forget to load/include a language module?",w={disableAutodetect:!0,name:"Plain text",contains:[]},b={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:"hljs-",cssSelector:"pre code",languages:null,__emitter:_};function T(m){return b.noHighlightRe.test(m)}function ae(m){let S=m.className+" ";S+=m.parentNode?m.parentNode.className:"";let D=b.languageDetectRe.exec(S);if(D){let q=Me(D[1]);return q||(Lt(J.replace("{}",D[1])),Lt("Falling back to no-highlight mode for this block.",m)),q?D[1]:"no-highlight"}return S.split(/\s+/).find(q=>T(q)||Me(q))}function Q(m,S,D){let q="",te="";typeof S=="object"?(q=m,D=S.ignoreIllegals,te=S.language):(be("10.7.0","highlight(lang, code, ...args) has been deprecated."),be("10.7.0",`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),te=m,q=S),D===void 0&&(D=!0);let _e={code:q,language:te};Ft("before:highlight",_e);let Le=_e.result?_e.result:yt(_e.language,_e.code,D);return Le.code=_e.code,Ft("after:highlight",Le),Le}function yt(m,S,D,q){let te=Object.create(null);function _e(v,k){return v.keywords[k]}function Le(){if(!C.keywords){ce.addText(F);return}let v=0;C.keywordPatternRe.lastIndex=0;let k=C.keywordPatternRe.exec(F),I="";for(;k;){I+=F.substring(v,k.index);let U=Te.case_insensitive?k[0].toLowerCase():k[0],ue=_e(C,U);if(ue){let[Ie,sa]=ue;if(ce.addText(I),I="",te[U]=(te[U]||0)+1,te[U]<=et&&(Gt+=sa),Ie.startsWith("_"))I+=k[0];else{let At=Te.classNameAliases[Ie]||Ie;je(k[0],At)}}else I+=k[0];v=C.keywordPatternRe.lastIndex,k=C.keywordPatternRe.exec(F)}I+=F.substring(v),ce.addText(I)}function Ut(){if(F==="")return;let v=null;if(typeof C.subLanguage=="string"){if(!g[C.subLanguage]){ce.addText(F);return}v=yt(C.subLanguage,F,!0,Ee[C.subLanguage]),Ee[C.subLanguage]=v._top}else v=xt(F,C.subLanguage.length?C.subLanguage:null);C.relevance>0&&(Gt+=v.relevance),ce.__addSublanguage(v._emitter,v.language)}function ve(){C.subLanguage!=null?Ut():Le(),F=""}function je(v,k){v!==""&&(ce.startScope(k),ce.addText(v),ce.endScope())}function Sa(v,k){let I=1,U=k.length-1;for(;I<=U;){if(!v._emit[I]){I++;continue}let ue=Te.classNameAliases[v[I]]||v[I],Ie=k[I];ue?je(Ie,ue):(F=Ie,Le(),F=""),I++}}function Ta(v,k){return v.scope&&typeof v.scope=="string"&&ce.openNode(Te.classNameAliases[v.scope]||v.scope),v.beginScope&&(v.beginScope._wrap?(je(F,Te.classNameAliases[v.beginScope._wrap]||v.beginScope._wrap),F=""):v.beginScope._multi&&(Sa(v.beginScope,k),F="")),C=Object.create(v,{parent:{value:C}}),C}function Na(v,k,I){let U=se(v.endRe,I);if(U){if(v["on:end"]){let ue=new r(v);v["on:end"](k,ue),ue.isMatchIgnored&&(U=!1)}if(U){for(;v.endsParent&&v.parent;)v=v.parent;return v}}if(v.endsWithParent)return Na(v.parent,k,I)}function Ca(v){return C.matcher.regexIndex===0?(F+=v[0],1):(Et=!0,0)}function or(v){let k=v[0],I=v.rule,U=new r(I),ue=[I.__beforeBegin,I["on:begin"]];for(let Ie of ue)if(Ie&&(Ie(v,U),U.isMatchIgnored))return Ca(k);return I.skip?F+=k:(I.excludeBegin&&(F+=k),ve(),!I.returnBegin&&!I.excludeBegin&&(F=k)),Ta(I,v),I.returnBegin?0:k.length}function Oa(v){let k=v[0],I=S.substring(v.index),U=Na(C,v,I);if(!U)return Bt;let ue=C;C.endScope&&C.endScope._wrap?(ve(),je(k,C.endScope._wrap)):C.endScope&&C.endScope._multi?(ve(),Sa(C.endScope,v)):ue.skip?F+=k:(ue.returnEnd||ue.excludeEnd||(F+=k),ve(),ue.excludeEnd&&(F=k));do C.scope&&ce.closeNode(),!C.skip&&!C.subLanguage&&(Gt+=C.relevance),C=C.parent;while(C!==U.parent);return U.starts&&Ta(U.starts,v),ue.returnEnd?0:k.length}function ia(){let v=[];for(let k=C;k!==Te;k=k.parent)k.scope&&v.unshift(k.scope);v.forEach(k=>ce.openNode(k))}let rt={};function Ht(v,k){let I=k&&k[0];if(F+=v,I==null)return ve(),0;if(rt.type==="begin"&&k.type==="end"&&rt.index===k.index&&I===""){if(F+=S.slice(k.index,k.index+1),!X){let U=new Error(`0 width match regex (${m})`);throw U.languageName=m,U.badRule=rt.rule,U}return 1}if(rt=k,k.type==="begin")return or(k);if(k.type==="illegal"&&!D){let U=new Error('Illegal lexeme "'+I+'" for mode "'+(C.scope||"<unnamed>")+'"');throw U.mode=C,U}else if(k.type==="end"){let U=Oa(k);if(U!==Bt)return U}if(k.type==="illegal"&&I==="")return k.index===S.length||(F+=`
`),1;if(We>1e5&&We>k.index*3)throw new Error("potential infinite loop, way more iterations than matches");return F+=I,I.length}let Te=Me(m);if(!Te)throw qe(J.replace("{}",m)),new Error('Unknown language: "'+m+'"');let qt=lt(Te),De="",C=q||qt,Ee={},ce=new b.__emitter(b);ia();let F="",Gt=0,Ve=0,We=0,Et=!1;try{if(Te.__emitTokens)Te.__emitTokens(S,ce);else{for(C.matcher.considerAll();;){We++,Et?Et=!1:C.matcher.considerAll(),C.matcher.lastIndex=Ve;let v=C.matcher.exec(S);if(!v)break;let k=S.substring(Ve,v.index),I=Ht(k,v);Ve=v.index+I}Ht(S.substring(Ve))}return ce.finalize(),De=ce.toHTML(),{language:m,value:De,relevance:Gt,illegal:!1,_emitter:ce,_top:C}}catch(v){if(v.message&&v.message.includes("Illegal"))return{language:m,value:zt(S),illegal:!0,relevance:0,_illegalBy:{message:v.message,index:Ve,context:S.slice(Ve-100,Ve+100),mode:v.mode,resultSoFar:De},_emitter:ce};if(X)return{language:m,value:zt(S),illegal:!1,relevance:0,errorRaised:v,_emitter:ce,_top:C};throw v}}function $t(m){let S={value:zt(m),illegal:!1,relevance:0,_top:w,_emitter:new b.__emitter(b)};return S._emitter.addText(m),S}function xt(m,S){S=S||b.languages||Object.keys(g);let D=$t(m),q=S.filter(Me).filter(na).map(ve=>yt(ve,m,!1));q.unshift(D);let te=q.sort((ve,je)=>{if(ve.relevance!==je.relevance)return je.relevance-ve.relevance;if(ve.language&&je.language){if(Me(ve.language).supersetOf===je.language)return 1;if(Me(je.language).supersetOf===ve.language)return-1}return 0}),[_e,Le]=te,Ut=_e;return Ut.secondBest=Le,Ut}function Ea(m,S,D){let q=S&&x[S]||D;m.classList.add("hljs"),m.classList.add(`language-${q}`)}function wt(m){let S=null,D=ae(m);if(T(D))return;if(Ft("before:highlightElement",{el:m,language:D}),m.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",m);return}if(m.children.length>0&&(b.ignoreUnescapedHTML||(console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."),console.warn("https://github.com/highlightjs/highlight.js/wiki/security"),console.warn("The element with unescaped HTML:"),console.warn(m)),b.throwUnescapedHTML))throw new _a("One of your code blocks includes unescaped HTML.",m.innerHTML);S=m;let q=S.textContent,te=D?Q(q,{language:D,ignoreIllegals:!0}):xt(q);m.innerHTML=te.value,m.dataset.highlighted="yes",Ea(m,D,te.language),m.result={language:te.language,re:te.relevance,relevance:te.relevance},te.secondBest&&(m.secondBest={language:te.secondBest.language,relevance:te.secondBest.relevance}),Ft("after:highlightElement",{el:m,result:te,text:q})}function tr(m){b=Pt(b,m)}let _t=()=>{Y(),be("10.6.0","initHighlighting() deprecated.  Use highlightAll() now.")};function ar(){Y(),be("10.6.0","initHighlightingOnLoad() deprecated.  Use highlightAll() now.")}let Aa=!1;function Y(){function m(){Y()}if(document.readyState==="loading"){Aa||window.addEventListener("DOMContentLoaded",m,!1),Aa=!0;return}document.querySelectorAll(b.cssSelector).forEach(wt)}function ct(m,S){let D=null;try{D=S(s)}catch(q){if(qe("Language definition for '{}' could not be registered.".replace("{}",m)),X)qe(q);else throw q;D=w}D.name||(D.name=m),g[m]=D,D.rawDefinition=S.bind(null,s),D.aliases&&ra(D.aliases,{languageName:m})}function rr(m){delete g[m];for(let S of Object.keys(x))x[S]===m&&delete x[S]}function ka(){return Object.keys(g)}function Me(m){return m=(m||"").toLowerCase(),g[m]||g[x[m]]}function ra(m,{languageName:S}){typeof m=="string"&&(m=[m]),m.forEach(D=>{x[D.toLowerCase()]=S})}function na(m){let S=Me(m);return S&&!S.disableAutodetect}function nr(m){m["before:highlightBlock"]&&!m["before:highlightElement"]&&(m["before:highlightElement"]=S=>{m["before:highlightBlock"](Object.assign({block:S.el},S))}),m["after:highlightBlock"]&&!m["after:highlightElement"]&&(m["after:highlightElement"]=S=>{m["after:highlightBlock"](Object.assign({block:S.el},S))})}function ir(m){nr(m),j.push(m)}function sr(m){let S=j.indexOf(m);S!==-1&&j.splice(S,1)}function Ft(m,S){let D=m;j.forEach(function(q){q[D]&&q[D](S)})}function at(m){return be("10.7.0","highlightBlock will be removed entirely in v12.0"),be("10.7.0","Please use highlightElement now."),wt(m)}Object.assign(s,{highlight:Q,highlightAuto:xt,highlightAll:Y,highlightElement:wt,highlightBlock:at,configure:tr,initHighlighting:_t,initHighlightingOnLoad:ar,registerLanguage:ct,unregisterLanguage:rr,listLanguages:ka,getLanguage:Me,registerAliases:ra,autoDetection:na,inherit:Pt,addPlugin:ir,removePlugin:sr}),s.debugMode=function(){X=!1},s.safeMode=function(){X=!0},s.versionString=wa,s.regex={concat:B,lookahead:A,either:G,optional:R,anyNumberOfTimes:P};for(let m in Rt)typeof Rt[m]=="object"&&a(Rt[m]);return Object.assign(s,Rt),s},we=tt({});we.newInstance=()=>tt({}),t.exports=we,we.HighlightJS=we,we.default=we}),ls=Ur(os(),1),Fa=ls.default;function cs(e,t){this.v=e,this.k=t}function Sn(e,t){(t==null||t>e.length)&&(t=e.length);for(var a=0,r=Array(t);a<t;a++)r[a]=e[a];return r}function ds(e){if(Array.isArray(e))return e}function us(e,t){var a=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(a!=null){var r,i,o,c,u=[],h=!0,f=!1;try{if(o=(a=a.call(e)).next,t===0){if(Object(a)!==a)return;h=!1}else for(;!(h=(r=o.call(a)).done)&&(u.push(r.value),u.length!==t);h=!0);}catch(E){f=!0,i=E}finally{try{if(!h&&a.return!=null&&(c=a.return(),Object(c)!==c))return}finally{if(f)throw i}}return u}}function hs(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ps(e,t){return ds(e)||us(e,t)||gs(e,t)||hs()}function gs(e,t){if(e){if(typeof e=="string")return Sn(e,t);var a={}.toString.call(e).slice(8,-1);return a==="Object"&&e.constructor&&(a=e.constructor.name),a==="Map"||a==="Set"?Array.from(e):a==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?Sn(e,t):void 0}}function Pa(e){var t,a;function r(o,c){try{var u=e[o](c),h=u.value,f=h instanceof cs;Promise.resolve(f?h.v:h).then(function(E){if(f){var O=o==="return"&&h.k?o:"next";if(!h.k||E.done)return r(O,E);E=e[O](E).value}i(!!u.done,E)},function(E){r("throw",E)})}catch(E){i(2,E)}}function i(o,c){o===2?t.reject(c):t.resolve({value:c,done:o}),(t=t.next)?r(t.key,t.arg):a=null}this._invoke=function(o,c){return new Promise(function(u,h){var f={key:o,arg:c,resolve:u,reject:h,next:null};a?a=a.next=f:(t=a=f,r(o,c))})},typeof e.return!="function"&&(this.return=void 0)}Pa.prototype[typeof Symbol=="function"&&Symbol.asyncIterator||"@@asyncIterator"]=function(){return this},Pa.prototype.next=function(e){return this._invoke("next",e)},Pa.prototype.throw=function(e){return this._invoke("throw",e)},Pa.prototype.return=function(e){return this._invoke("return",e)};var Gn=Object.entries,Tn=Object.setPrototypeOf,fs=Object.isFrozen,Vn=Object.getPrototypeOf,Wn=Object.getOwnPropertyDescriptor,he=Object.freeze,me=Object.seal,Jt=Object.create,Kn=typeof Reflect<"u"&&Reflect,Or=Kn.apply,Rr=Kn.construct;he||(he=function(e){return e});me||(me=function(e){return e});Or||(Or=function(e,t){for(var a=arguments.length,r=new Array(a>2?a-2:0),i=2;i<a;i++)r[i-2]=arguments[i];return e.apply(t,r)});Rr||(Rr=function(e){for(var t=arguments.length,a=new Array(t>1?t-1:0),r=1;r<t;r++)a[r-1]=arguments[r];return new e(...a)});var nt=ee(Array.prototype.forEach);Array.prototype.indexOf;var ms=ee(Array.prototype.lastIndexOf),Nn=ee(Array.prototype.pop),pa=ee(Array.prototype.push),bs=ee(Array.prototype.slice),vs=ee(Array.prototype.splice),Yt=Array.isArray,wr=Jn(Set),_r=ee(Set.prototype.add),ga=ee(Set.prototype.has),Ct=ee(String.prototype.toLowerCase),Er=ee(String.prototype.toString),Cn=ee(String.prototype.match),fa=ee(String.prototype.replace),On=ee(String.prototype.indexOf),ys=ee(String.prototype.trim),xs=ee(Number.prototype.toString),ws=ee(Boolean.prototype.toString),Rn=typeof BigInt>"u"?null:ee(BigInt.prototype.toString),Mn=typeof Symbol>"u"?null:ee(Symbol.prototype.toString),ke=ee(Object.prototype.hasOwnProperty),ma=ee(Object.prototype.toString),fe=ee(RegExp.prototype.test),it=Jn(TypeError);function ee(e){return function(t){t instanceof RegExp&&(t.lastIndex=0);for(var a=arguments.length,r=new Array(a>1?a-1:0),i=1;i<a;i++)r[i-1]=arguments[i];return Or(e,t,r)}}function Jn(e){return function(){for(var t=arguments.length,a=new Array(t),r=0;r<t;r++)a[r]=arguments[r];return Rr(e,a)}}function $(e,t){let a=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Ct;if(Tn&&Tn(e,null),!Yt(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i=="string"){let o=a(i);o!==i&&(fs(t)||(t[r]=o),i=o)}e[i]=!0}return e}function _s(e){for(let t=0;t<e.length;t++)ke(e,t)||(e[t]=null);return e}function Ne(e){let t=Jt(null);for(let r of Gn(e)){var a=ps(r,2);let i=a[0],o=a[1];ke(e,i)&&(Yt(o)?t[i]=_s(o):o&&typeof o=="object"&&o.constructor===Object?t[i]=Ne(o):t[i]=o)}return t}function Es(e){switch(typeof e){case"string":return e;case"number":return xs(e);case"boolean":return ws(e);case"bigint":return Rn?Rn(e):"0";case"symbol":return Mn?Mn(e):"Symbol()";case"undefined":return ma(e);case"function":case"object":{if(e===null)return ma(e);let t=e,a=Pe(t,"toString");if(typeof a=="function"){let r=a(t);return typeof r=="string"?r:ma(r)}return ma(e)}default:return ma(e)}}function Pe(e,t){for(;e!==null;){let r=Wn(e,t);if(r){if(r.get)return ee(r.get);if(typeof r.value=="function")return ee(r.value)}e=Vn(e)}function a(){return null}return a}function As(e,t){for(;e!==null;){let a=Wn(e,t);if(a)return a.get?ee(a.get):null;e=Vn(e)}return null}function ks(e){try{return fe(e,""),!0}catch{return!1}}var Ln=he(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Ar=he(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","enterkeyhint","exportparts","filter","font","g","glyph","glyphref","hkern","image","inputmode","line","lineargradient","marker","mask","metadata","mpath","part","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),kr=he(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),Ss=he(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Sr=he(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),Ts=he(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),jn=he(["#text"]),Dn=he(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Tr=he(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),In=he(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Ba=he(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),Ns=me(/{{[\w\W]*|^[\w\W]*}}/g),Cs=me(/<%[\w\W]*|^[\w\W]*%>/g),Os=me(/\${[\w\W]*/g),Rs=me(/^data-[\-\w.\u00B7-\uFFFF]+$/),Ms=me(/^aria-[\-\w]+$/),zn=me(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Ls=me(/^(?:\w+script|data):/i),js=me(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Ds=me(/^html$/i),Is=me(/^[a-z][.\w]*(-[.\w]+)+$/i),Nr=me(/<[/\w!]/g),Pn=me(/<[/\w]/g),zs=me(/<\/no(script|embed|frames)/i),Bn=me(/\/>/i),ie={element:1,attribute:2,text:3,cdataSection:4,entityReference:5,entityNode:6,processingInstruction:7,comment:8,document:9,documentType:10,documentFragment:11,notation:12},Ps=he($({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),Bs=function(){return typeof window>"u"?null:window},$s=function(e,t){if(typeof e!="object"||typeof e.createPolicy!="function")return null;let a=null,r="data-tt-policy-suffix";t&&t.hasAttribute(r)&&(a=t.getAttribute(r));let i="dompurify"+(a?"#"+a:"");try{return e.createPolicy(i,{createHTML(o){return o},createScriptURL(o){return o}})}catch{return console.warn("TrustedTypes policy "+i+" could not be created."),null}},$n=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},pt=function(e,t,a,r){return ke(e,t)&&Yt(e[t])?$(r.base?Ne(r.base):{},e[t],r.transform):a},Cr=function(e,t,a){let r=ke(e,t)?e[t]:void 0;return r&&typeof r=="object"?Ne(r):a()};function Yn(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Bs(),t=n=>Yn(n);if(t.version="3.4.17",t.removed=[],!e||!e.document||e.document.nodeType!==ie.document||!e.Element)return t.isSupported=!1,t;let a=e.document,r=a,i=r.currentScript;e.DocumentFragment;let o=e.HTMLTemplateElement,c=e.Node,u=e.Element,h=e.NodeFilter;e.NamedNodeMap===void 0&&(e.NamedNodeMap||e.MozNamedAttrMap),e.HTMLFormElement;let f=e.DOMParser,E=e.trustedTypes,O=u.prototype,_=Pe(O,"cloneNode"),L=Pe(O,"remove"),A=Pe(O,"removeAttributeNode"),P=Pe(O,"nextSibling"),R=Pe(O,"childNodes"),B=Pe(O,"parentNode"),H=Pe(O,"shadowRoot"),G=Pe(O,"attributes"),Z=c&&c.prototype?Pe(c.prototype,"nodeType"):null,se=c&&c.prototype?Pe(c.prototype,"nodeName"):null,st=c&&c.prototype?Pe(c.prototype,"ownerDocument"):null,oe=function(n){return Z?Z(n):n.nodeType},Ye=function(n){return se?se(n):n.nodeName},ft=As(O,"namespaceURI"),Ze=function(n){return ft?ft(n):n.namespaceURI};if(typeof o=="function"){let n=a.createElement("template");n.content&&n.content.ownerDocument&&(a=n.content.ownerDocument)}let le,Ce="",ot,Ot=!1,$e=0,Fe=function(){if($e>0)throw it('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},ne=function(n){Fe(),$e++;try{return le.createHTML(n)}finally{$e--}},Ue=function(n){Fe(),$e++;try{return le.createScriptURL(n)}finally{$e--}},Xe=function(){return Ot||(ot=$s(E,i),Ot=!0),ot},Se=a,Qe=Se.implementation,mt=Se.createNodeIterator,Va=Se.createDocumentFragment,Wa=Se.getElementsByTagName,Ka=r.importNode,V=$n();t.isSupported=typeof Gn=="function"&&typeof B=="function"&&Qe&&Qe.createHTMLDocument!==void 0;let Ja=Ns,Ya=Cs,Za=Os,Xa=Rs,Qa=Ms,Rt=Ls,va=js,er=Is,ya=zn,W=null,Xt=$({},[...Ln,...Ar,...kr,...Sr,...jn]),K=null,Qt=$({},[...Dn,...Tr,...In,...Ba]),Oe=Object.seal(Jt(null,{tagNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeNameCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},allowCustomizedBuiltInElements:{writable:!0,configurable:!1,enumerable:!0,value:!1}})),bt=null,ea=null,He=Object.seal(Jt(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),xa=!0,Mt=!0,qe=!1,Lt=!0,be=!1,Re=!0,Ge=!1,ta=!1,jt=null,Dt=null,aa=!1,lt=!1,vt=!1,It=!1,wa=!0,_a=!1,zt="user-content-",Pt=!0,Bt=!1,et=null,tt={},we=null,s=$({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]),g=null,x=$({},["audio","video","img","source","image","track"]),j=null,X=$({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),J="http://www.w3.org/1998/Math/MathML",w="http://www.w3.org/2000/svg",b="http://www.w3.org/1999/xhtml",T=b,ae=!1,Q=null,yt=$({},[J,w,b],Er),$t=he(["mi","mo","mn","ms","mtext"]),xt=$({},$t),Ea=he(["annotation-xml"]),wt=$({},Ea),tr=$({},["title","style","font","a","script"]),_t=null,ar=["application/xhtml+xml","text/html"],Aa="text/html",Y=null,ct=null,rr=a.createElement("form"),ka=function(n){return n instanceof RegExp||n instanceof Function},Me=function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};if(ct&&ct===n)return;(!n||typeof n!="object")&&(n={}),n=Ne(n),_t=ar.indexOf(n.PARSER_MEDIA_TYPE)===-1?Aa:n.PARSER_MEDIA_TYPE,Y=_t==="application/xhtml+xml"?Er:Ct,W=pt(n,"ALLOWED_TAGS",Xt,{transform:Y}),K=pt(n,"ALLOWED_ATTR",Qt,{transform:Y}),Q=pt(n,"ALLOWED_NAMESPACES",yt,{transform:Er}),j=pt(n,"ADD_URI_SAFE_ATTR",X,{transform:Y,base:X}),g=pt(n,"ADD_DATA_URI_TAGS",x,{transform:Y,base:x}),we=pt(n,"FORBID_CONTENTS",s,{transform:Y}),bt=pt(n,"FORBID_TAGS",Ne({}),{transform:Y}),ea=pt(n,"FORBID_ATTR",Ne({}),{transform:Y}),tt=ke(n,"USE_PROFILES")?n.USE_PROFILES&&typeof n.USE_PROFILES=="object"?Ne(n.USE_PROFILES):n.USE_PROFILES:!1,xa=n.ALLOW_ARIA_ATTR!==!1,Mt=n.ALLOW_DATA_ATTR!==!1,qe=n.ALLOW_UNKNOWN_PROTOCOLS||!1,Lt=n.ALLOW_SELF_CLOSE_IN_ATTR!==!1,be=n.SAFE_FOR_TEMPLATES||!1,Re=n.SAFE_FOR_XML!==!1,Ge=n.WHOLE_DOCUMENT||!1,lt=n.RETURN_DOM||!1,vt=n.RETURN_DOM_FRAGMENT||!1,It=n.RETURN_TRUSTED_TYPE||!1,aa=n.FORCE_BODY||!1,wa=n.SANITIZE_DOM!==!1,_a=n.SANITIZE_NAMED_PROPS||!1,Pt=n.KEEP_CONTENT!==!1,Bt=n.IN_PLACE||!1,ya=ks(n.ALLOWED_URI_REGEXP)?n.ALLOWED_URI_REGEXP:zn,T=typeof n.NAMESPACE=="string"?n.NAMESPACE:b,xt=Cr(n,"MATHML_TEXT_INTEGRATION_POINTS",()=>$({},$t)),wt=Cr(n,"HTML_INTEGRATION_POINTS",()=>$({},Ea));let l=Cr(n,"CUSTOM_ELEMENT_HANDLING",()=>Jt(null));if(Oe=Jt(null),ke(l,"tagNameCheck")&&ka(l.tagNameCheck)&&(Oe.tagNameCheck=l.tagNameCheck),ke(l,"attributeNameCheck")&&ka(l.attributeNameCheck)&&(Oe.attributeNameCheck=l.attributeNameCheck),ke(l,"allowCustomizedBuiltInElements")&&typeof l.allowCustomizedBuiltInElements=="boolean"&&(Oe.allowCustomizedBuiltInElements=l.allowCustomizedBuiltInElements),me(Oe),be&&(Mt=!1),vt&&(lt=!0),tt&&(W=$({},jn),K=Jt(null),tt.html===!0&&($(W,Ln),$(K,Dn)),tt.svg===!0&&($(W,Ar),$(K,Tr),$(K,Ba)),tt.svgFilters===!0&&($(W,kr),$(K,Tr),$(K,Ba)),tt.mathMl===!0&&($(W,Sr),$(K,In),$(K,Ba))),He.tagCheck=null,He.attributeCheck=null,ke(n,"ADD_TAGS")&&(typeof n.ADD_TAGS=="function"?He.tagCheck=n.ADD_TAGS:Yt(n.ADD_TAGS)&&(W===Xt&&(W=Ne(W)),$(W,n.ADD_TAGS,Y))),ke(n,"ADD_ATTR")&&(typeof n.ADD_ATTR=="function"?He.attributeCheck=n.ADD_ATTR:Yt(n.ADD_ATTR)&&(K===Qt&&(K=Ne(K)),$(K,n.ADD_ATTR,Y))),ke(n,"ADD_FORBID_CONTENTS")&&Yt(n.ADD_FORBID_CONTENTS)&&(we===s&&(we=Ne(we)),$(we,n.ADD_FORBID_CONTENTS,Y)),Pt&&(W["#text"]=!0),Ge&&$(W,["html","head","body"]),W.table&&($(W,["tbody"]),delete bt.tbody),n.TRUSTED_TYPES_POLICY){if(typeof n.TRUSTED_TYPES_POLICY.createHTML!="function")throw it('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof n.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw it('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');let d=le;le=n.TRUSTED_TYPES_POLICY;try{Ce=ne("")}catch(p){throw le=d,p}}else n.TRUSTED_TYPES_POLICY===null?(le=void 0,Ce=""):(le===void 0&&(le=Xe()),le&&typeof Ce=="string"&&(Ce=ne("")));he&&he(n),ct=n},ra=$({},[...Ar,...kr,...Ss]),na=$({},[...Sr,...Ts]),nr=function(n,l,d){return l.namespaceURI===b?n==="svg":l.namespaceURI===J?n==="svg"&&(d==="annotation-xml"||xt[d]):!!ra[n]},ir=function(n,l,d){return l.namespaceURI===b?n==="math":l.namespaceURI===w?n==="math"&&wt[d]:!!na[n]},sr=function(n,l,d){return l.namespaceURI===w&&!wt[d]||l.namespaceURI===J&&!xt[d]?!1:!na[n]&&(tr[n]||!ra[n])},Ft=function(n){let l=Ze(n),d=Ct(Ye(n)),p=B(n),N,M;return p&&oe(p)===ie.element?(N={namespaceURI:Ze(p)},M=Ct(Ye(p))):(N={namespaceURI:T},M="template"),Q[l]?l===w?nr(d,N,M):l===J?ir(d,N,M):l===b?sr(d,N,M):!!(_t==="application/xhtml+xml"&&Q[l]):!1},at=function(n){pa(t.removed,{element:n});try{B(n).removeChild(n)}catch{if(L(n),!B(n))throw it("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},m=function(n,l,d){try{A(n,l)}catch{try{n.removeAttribute(d)}catch{}}},S=function(n){_e(n);let l=R(n);l&&nt(bs(l),p=>{try{L(p)}catch{}});let d=oe(n)===ie.element?G(n):null;if(d)for(let p=d.length-1;p>=0;--p){let N=d[p],M=N&&N.name;typeof M=="string"&&m(n,N,M)}},D=function(n,l,d){if(!d)try{d=l.getAttributeNode(n)}catch{d=null}pa(t.removed,{attribute:d||null,from:l});try{d?A(l,d):l.removeAttribute(n)}catch{try{l.removeAttribute(n)}catch{}}if(n==="is")if(lt||vt)try{at(l)}catch{}else try{l.setAttribute(n,"")}catch{}},q=function(n){let l=G(n);if(l)for(let d=l.length-1;d>=0;--d){let p=l[d],N=p&&p.name;typeof N!="string"||K[Y(N)]||m(n,p,N)}},te=function(n,l){let d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1,p=[n];for(;p.length>0;){let N=p.pop();if(l(N)===!1)continue;if(d&&oe(N)===ie.element){let z=H(N);De(z)&&p.push(z)}let M=R(N);if(M)for(let z=M.length-1;z>=0;--z)p.push(M[z])}},_e=function(n){te(n,l=>{oe(l)===ie.element&&q(l)})},Le=function(n){let l=[];return te(n,d=>{l.push(d)},!0),l},Ut=function(n,l){let d=wr();nt(Le(n),p=>{oe(p)===ie.element&&_r(d,p)}),nt(l,p=>{oe(p)===ie.element&&!ga(d,p)&&q(p)})},ve=function(n,l){let d=!1;return nt(t.removed,p=>{p.element&&(d=d||p.element===n,_e(p.element))}),Ut(n,l),d},je=8,Sa=function(n,l){let d=et,p=null,N=()=>(p||(p=wr(),nt(l,M=>{_r(p,M)})),p);for(let M=0;;M++){let z=Le(n),re=[n],dt=!1;if(nt(z,ze=>{oe(ze)===ie.documentFragment?pa(re,ze):!dt&&!ga(d,ze)&&(dt=ga(N(),ze))}),!dt)return;if(M>=je)throw it("the tree kept changing during in-place sanitization; refusing to return it");nt(re,(ze,Ae)=>{Ta(ze,Ae>0,n,N())})}},Ta=function(n,l,d,p){let N=ia(n),M;for(;M=N.nextNode();)!ga(p,M)||ga(et,M)||(l&&Ee(V.uponSanitizeShadowNode,M,null),Et(M,d),sa(M,d),De(M.content)&&At(M.content))},Na=function(n){et&&_r(et,n)},Ca=function(n,l){return Re?n==="patchsrc"?!0:n==="for"&&l!=="label"&&l!=="output":!1},or=function(n){Re&&te(n,l=>{let d=oe(l);if(d===ie.processingInstruction||d===ie.comment&&fe(Pn,l.data)){try{L(l)}catch{}return!1}if(d===ie.element){let p=l,N=Y(Ye(l));try{p.hasAttribute&&p.hasAttribute("patchsrc")&&p.removeAttribute("patchsrc"),p.hasAttribute&&p.hasAttribute("for")&&Ca("for",N)&&p.removeAttribute("for")}catch{}}return!0})},Oa=function(n){let l=null,d=null;if(aa)n="<remove></remove>"+n;else{let M=Cn(n,/^[\r\n\t ]+/);d=M&&M[0]}_t==="application/xhtml+xml"&&T===b&&(n='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+n+"</body></html>");let p=le?ne(n):n;if(T===b)try{l=new f().parseFromString(p,_t)}catch{}if(!l||!l.documentElement){l=Qe.createDocument(T,"template",null);try{l.documentElement.innerHTML=ae?Ce:p}catch{}}let N=l.body||l.documentElement;return n&&d&&N.insertBefore(a.createTextNode(d),N.childNodes[0]||null),T===b?Wa.call(l,Ge?"html":"body")[0]:Ge?l.documentElement:N},ia=function(n){let l=st?st(n):n.ownerDocument;return mt.call(l||n,n,h.SHOW_ELEMENT|h.SHOW_COMMENT|h.SHOW_TEXT|h.SHOW_PROCESSING_INSTRUCTION|h.SHOW_CDATA_SECTION,null)},rt=function(n){return n=fa(n,Ja," "),n=fa(n,Ya," "),n=fa(n,Za," "),n},Ht=function(n){var l;Te(n);let d=(l=n.querySelectorAll)===null||l===void 0?void 0:l.call(n,"template");d&&nt(d,p=>{De(p.content)&&Ht(p.content)})},Te=function(n){n.normalize();let l=st?st(n):n.ownerDocument,d=mt.call(l||n,n,h.SHOW_TEXT|h.SHOW_COMMENT|h.SHOW_CDATA_SECTION|h.SHOW_PROCESSING_INSTRUCTION,null),p=d.nextNode();for(;p;)p.data=rt(p.data),p=d.nextNode()},qt=function(n){let l=se?se(n):null;return typeof l!="string"||Y(l)!=="form"?!1:typeof n.nodeName!="string"||typeof n.textContent!="string"||typeof n.removeChild!="function"||n.attributes!==G(n)||typeof n.removeAttribute!="function"||typeof n.removeAttributeNode!="function"||typeof n.getAttributeNode!="function"||typeof n.setAttribute!="function"||typeof n.namespaceURI!="string"||typeof n.insertBefore!="function"||typeof n.hasChildNodes!="function"||n.nodeType!==Z(n)||n.childNodes!==R(n)},De=function(n){if(!Z||typeof n!="object"||n===null)return!1;try{return Z(n)===ie.documentFragment}catch{return!1}},C=function(n){if(!Z||typeof n!="object"||n===null)return!1;try{return typeof Z(n)=="number"}catch{return!1}};function Ee(n,l,d){n.length!==0&&nt(n,p=>{p.call(t,l,d,ct)})}let ce=function(n,l){return!!(Re&&n.hasChildNodes()&&!C(n.firstElementChild)&&fe(Nr,n.textContent)&&fe(Nr,n.innerHTML)||Re&&Ps[l]&&oe(n)===ie.element&&Ze(n)===b&&(C(n.firstElementChild)||typeof n.textContent=="string"&&fe(Nr,n.textContent))||n.nodeType===ie.processingInstruction||Re&&n.nodeType===ie.comment&&fe(Pn,n.data))},F=function(n,l){if(n instanceof RegExp)return fe(n,l);if(n instanceof Function){for(var d=arguments.length,p=new Array(d>2?d-2:0),N=2;N<d;N++)p[N-2]=arguments[N];return!!n(l,...p)}return!1},Gt=function(n,l,d){if(!bt[l]&&I(l)&&F(Oe.tagNameCheck,l))return!1;if(Pt&&!we[l]&&!we[Ct(l)]){let p=B(n),N=R(n);if(N&&p){let M=N.length;for(let z=M-1;z>=0;--z){let re=n===d?_(N[z],!0):N[z];p.insertBefore(re,P(n))}}}return at(n),!0},Ve=function(n,l,d,p){return n.length===0?l:l===d||l===p?Ne(l):l},We=function(n,l){return n===l||B(n)!==null?!1:(Bt&&_e(n),!0)},Et=function(n,l){if(Na(n),Ee(V.beforeSanitizeElements,n,null),We(n,l))return!0;if(qt(n))return at(n),!0;let d=Y(Ye(n));if(W=Ve(V.uponSanitizeElement,W,Xt,jt),Ee(V.uponSanitizeElement,n,{tagName:d,allowedTags:W}),We(n,l))return!0;if(ce(n,d))return at(n),!0;if(bt[d]||!(He.tagCheck instanceof Function&&He.tagCheck(d))&&!W[d]){let p=Gt(n,d,l);return p===!1&&(Ee(V.afterSanitizeElements,n,null),We(n,l))?!0:p}if(oe(n)===ie.element&&!Ft(n)||(d==="noscript"||d==="noembed"||d==="noframes")&&fe(zs,n.innerHTML))return at(n),!0;if(be&&n.nodeType===ie.text){let p=rt(n.textContent);n.textContent!==p&&(pa(t.removed,{element:n.cloneNode()}),n.textContent=p)}return Ee(V.afterSanitizeElements,n,null),We(n,l)},v=function(n,l,d){if(ea[l]||Ca(l,n)||wa&&(l==="id"||l==="name")&&(d in a||d in rr))return!1;let p=K[l]||He.attributeCheck instanceof Function&&He.attributeCheck(l,n);return Mt&&fe(Xa,l)||xa&&fe(Qa,l)?!0:p?j[l]||fe(ya,fa(d,va,""))||(l==="src"||l==="xlink:href"||l==="href")&&n!=="script"&&On(d,"data:")===0&&g[n]||qe&&!fe(Rt,fa(d,va,""))?!0:!d:I(n)&&F(Oe.tagNameCheck,n)&&F(Oe.attributeNameCheck,l,n)||l==="is"&&Oe.allowCustomizedBuiltInElements&&F(Oe.tagNameCheck,d)},k=$({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),I=function(n){return!k[Ct(n)]&&fe(er,n)},U=function(n,l,d,p){if(le&&typeof E=="object"&&typeof E.getAttributeType=="function"&&!d)switch(E.getAttributeType(n,l)){case"TrustedHTML":return ne(p);case"TrustedScriptURL":return Ue(p)}return p},ue=function(n,l,d,p){try{return d?n.setAttributeNS(d,l,p):n.setAttribute(l,p),qt(n)?(at(n),!1):!0}catch{return D(l,n),!1}},Ie=function(n,l){return Re&&fe(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,l)?!0:Ct(n)==="attributename"&&Cn(l,"href")!==null},sa=function(n,l){if(Ee(V.beforeSanitizeAttributes,n,null),We(n,l))return;let d=n.attributes;if(!d||qt(n))return;K=Ve(V.uponSanitizeAttribute,K,Qt,Dt);let p={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:K,forceKeepAttr:void 0},N=d.length,M=Y(n.nodeName);for(;N--;){let z=d[N],re=z.name,dt=z.namespaceURI,ze=z.value,Ae=Y(re),Ke=ze,pe=re==="value"?Ke:ys(Ke),zr=!1;if(p.attrName=Ae,p.attrValue=pe,p.keepAttr=!0,p.forceKeepAttr=void 0,Ee(V.uponSanitizeAttribute,n,p),pe=p.attrValue,_a&&(Ae==="id"||Ae==="name")&&On(pe,zt)!==0&&(D(re,n,z),pe=zt+pe,zr=!0),Ie(re,pe)){D(re,n,z);continue}if(!p.forceKeepAttr){if(!p.keepAttr){D(re,n,z);continue}if(!Lt&&fe(Bn,pe)){D(re,n,z);continue}if(be&&(pe=rt(pe)),!v(M,Ae,pe)){D(re,n,z);continue}pe=U(M,Ae,dt,pe),pe!==Ke&&ue(n,re,dt,pe)&&zr&&Nn(t.removed)}}Ee(V.afterSanitizeAttributes,n,null),We(n,l)},At=function(n){let l=null,d=ia(n);for(Ee(V.beforeSanitizeShadowDOM,n,null);l=d.nextNode();)if(Ee(V.uponSanitizeShadowNode,l,null),Et(l,n),sa(l,n),De(l.content)&&At(l.content),oe(l)===ie.element){let p=H(l);De(p)&&(lr(p),At(p))}be&&Te(n),Ee(V.afterSanitizeShadowDOM,n,null)},lr=function(n){let l=[{node:n,shadow:null}];for(;l.length>0;){let d=l.pop();if(d.shadow){At(d.shadow);continue}let p=d.node,N=oe(p)===ie.element,M=R(p);if(M)for(let z=M.length-1;z>=0;--z)l.push({node:M[z],shadow:null});if(N){let z=se?se(p):null;if(typeof z=="string"&&Y(z)==="template"){let re=p.content;De(re)&&l.push({node:re,shadow:null})}}if(N){let z=H(p);De(z)&&l.push({node:null,shadow:z},{node:z,shadow:null})}}};return t.sanitize=function(n){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},d=null,p=null,N=null,M=null;if(ae=!n,ae&&(n="<!-->"),typeof n!="string"&&!C(n)&&(n=Es(n),typeof n!="string"))throw it("dirty is not a string, aborting");if(!t.isSupported)return n;ta?(W=jt,K=Dt):Me(l),(V.uponSanitizeElement.length>0||V.uponSanitizeAttribute.length>0)&&(W=Ne(W)),V.uponSanitizeAttribute.length>0&&(K=Ne(K)),t.removed=[];let z=Bt&&typeof n!="string"&&C(n),re=[],dt=et;if(z){or(n);let Ke=Ye(n);if(typeof Ke=="string"){let pe=Y(Ke);if(!W[pe]||bt[pe])throw S(n),it("root node is forbidden and cannot be sanitized in-place")}if(qt(n))throw S(n),it("root node is clobbered and cannot be sanitized in-place");re=Le(n),et=wr()}else if(C(n))d=Oa("<!---->"),p=d.ownerDocument.importNode(n,!0),p.nodeType===ie.element&&p.nodeName==="BODY"||p.nodeName==="HTML"?d=p:d.appendChild(p),lr(d);else{if(!lt&&!be&&!Ge&&n.indexOf("<")===-1)return le&&It?ne(n):n;if(d=Oa(n),!d)return lt?null:It?Ce:""}d&&aa&&at(d.firstChild);let ze=z?n:d;try{z&&lr(n);let Ke=ia(ze);for(;N=Ke.nextNode();)Et(N,ze),sa(N,ze),De(N.content)&&At(N.content);z&&Sa(n,re)}catch(Ke){throw z&&(S(n),ve(n,re)),Ke}finally{et=dt}if(z){if(ve(n,re))throw it("a node selected for removal could not be safely returned; refusing to sanitize in place");return be&&Ht(n),n}if(lt){if(be&&Ht(d),vt)for(M=Va.call(d.ownerDocument);d.firstChild;)M.appendChild(d.firstChild);else M=d;return(K.shadowroot||K.shadowrootmode)&&(M=Ka.call(r,M,!0)),M}let Ae=Ge?d.outerHTML:d.innerHTML;return Ge&&W["!doctype"]&&d.ownerDocument&&d.ownerDocument.doctype&&d.ownerDocument.doctype.name&&fe(Ds,d.ownerDocument.doctype.name)&&(Ae="<!DOCTYPE "+d.ownerDocument.doctype.name+`>
`+Ae),be&&(Ae=rt(Ae)),le&&It?ne(Ae):Ae},t.setConfig=function(){let n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Me(n),ta=!0,jt=W,Dt=K},t.clearConfig=function(){ct=null,ta=!1,jt=null,Dt=null,le=ot,Ce=""},t.isValidAttribute=function(n,l,d){ct||Me({});let p=Y(n),N=Y(l);return typeof d=="string"&&(Ie(l,d)||!Lt&&fe(Bn,d))?!1:v(p,N,d)},t.addHook=function(n,l){typeof l=="function"&&ke(V,n)&&pa(V[n],l)},t.removeHook=function(n,l){if(ke(V,n)){if(l!==void 0){let d=ms(V[n],l);return d===-1?void 0:vs(V[n],d,1)[0]}return Nn(V[n])}},t.removeHooks=function(n){ke(V,n)&&(V[n]=[])},t.removeAllHooks=function(){V=$n()},t}var Mr=Yn(),Fn="vitrine",ol=Object.freeze(["a","abbr","b","blockquote","br","caption","code","col","colgroup","dd","del","details","div","dl","dt","em","figcaption","figure","h1","h2","h3","h4","h5","h6","hr","i","img","input","ins","kbd","li","mark","ol","p","pre","q","s","samp","small","span","strong","sub","summary","sup","table","tbody","td","tfoot","th","thead","tr","u","ul","var"]),ll=Object.freeze(["align","alt","checked","class","colspan","dir","disabled","height","href","lang","open","rowspan","span","src","start","title","type","width"]);var ba;function Lr(){if(ba!==void 0)return ba;ba=null;let e=globalThis.trustedTypes;if(e&&typeof e.createPolicy=="function")try{ba=e.createPolicy(Fn,{createHTML:t=>t,createScriptURL:t=>t})}catch{console.warn(`[vitrine] Could not create the "${Fn}" Trusted Types policy. Add it to your CSP "trusted-types" directive.`)}return ba??null}function Fs(e){let t=document.createDocumentFragment();return t.append(document.createTextNode(String(e))),t}var Nt;function Us(){if(Nt!==void 0)return Nt;Nt=!1;try{if(!Mr.isSupported)return!1;let e=Mr.sanitize('<b>1</b><script>1<\/script><a href="javascript:1">a</a>',{RETURN_DOM_FRAGMENT:!0,...Lr()?{TRUSTED_TYPES_POLICY:Lr()}:{}});Nt=e instanceof DocumentFragment&&e.querySelector("b")!==null&&e.querySelector("script")===null&&!e.querySelector("a")?.hasAttribute("href")}catch{Nt=!1}return Nt||console.warn("[vitrine] HTML sanitizer unavailable: rich content is shown as plain text."),Nt}var Hs=/^(?:hljs-[\w-]{1,40}|[a-z]{1,20}_{1,2})$/;function qs(e){if(!Us())return Fs(e);let t=Lr(),a={ALLOWED_TAGS:["span"],ALLOWED_ATTR:["class"],ALLOW_DATA_ATTR:!1,ALLOW_ARIA_ATTR:!1,RETURN_DOM_FRAGMENT:!0,KEEP_CONTENT:!0};t&&(a.TRUSTED_TYPES_POLICY=t);let r=Mr.sanitize(String(e),a);for(let i of Array.from(r.querySelectorAll("[class]"))){let o=Array.from(i.classList).filter(c=>Hs.test(c));o.length?i.setAttribute("class",o.join(" ")):i.removeAttribute("class")}return r}var cl=Object.freeze(["script","style","iframe","object","embed","form","input","button","textarea","select","link","meta","base","img","image","video","audio","source","animate","animateMotion","animateTransform","set","feImage"]);function Gs(e){let t=e.regex,a={},r={begin:/\$\{/,end:/\}/,contains:["self",{begin:/:-/,contains:[a]}]};Object.assign(a,{className:"variable",variants:[{begin:t.concat(/\$[\w\d#@][\w\d_]*/,"(?![\\w\\d])(?![$])")},r]});let i={className:"subst",begin:/\$\(/,end:/\)/,contains:[e.BACKSLASH_ESCAPE]},o=e.inherit(e.COMMENT(),{match:[/(^|\s)/,/#.*$/],scope:{2:"comment"}}),c={begin:/<<-?\s*(?=\w+)/,starts:{contains:[e.END_SAME_AS_BEGIN({begin:/(\w+)/,end:/(\w+)/,className:"string"})]}},u={className:"string",begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,a,i]};i.contains.push(u);let h={match:/\\"/},f={className:"string",begin:/'/,end:/'/},E={match:/\\'/},O={begin:/\$?\(\(/,end:/\)\)/,contains:[{begin:/\d+#[0-9a-f]+/,className:"number"},e.NUMBER_MODE,a]},_=["fish","bash","zsh","sh","csh","ksh","tcsh","dash","scsh"],L=e.SHEBANG({binary:`(${_.join("|")})`,relevance:10}),A={className:"function",begin:/\w[\w\d_]*\s*\(\s*\)\s*\{/,returnBegin:!0,contains:[e.inherit(e.TITLE_MODE,{begin:/\w[\w\d_]*/})],relevance:0},P=["if","then","else","elif","fi","time","for","while","until","in","do","done","case","esac","coproc","function","select"],R=["true","false"],B={match:/(\/[a-z._-]+)+/},H=["break","cd","continue","eval","exec","exit","export","getopts","hash","pwd","readonly","return","shift","test","times","trap","umask","unset"],G=["alias","bind","builtin","caller","command","declare","echo","enable","help","let","local","logout","mapfile","printf","read","readarray","source","sudo","type","typeset","ulimit","unalias"],Z=["autoload","bg","bindkey","bye","cap","chdir","clone","comparguments","compcall","compctl","compdescribe","compfiles","compgroups","compquote","comptags","comptry","compvalues","dirs","disable","disown","echotc","echoti","emulate","fc","fg","float","functions","getcap","getln","history","integer","jobs","kill","limit","log","noglob","popd","print","pushd","pushln","rehash","sched","setcap","setopt","stat","suspend","ttyctl","unfunction","unhash","unlimit","unsetopt","vared","wait","whence","where","which","zcompile","zformat","zftp","zle","zmodload","zparseopts","zprof","zpty","zregexparse","zsocket","zstyle","ztcp"],se=["chcon","chgrp","chown","chmod","cp","dd","df","dir","dircolors","ln","ls","mkdir","mkfifo","mknod","mktemp","mv","realpath","rm","rmdir","shred","sync","touch","truncate","vdir","b2sum","base32","base64","cat","cksum","comm","csplit","cut","expand","fmt","fold","head","join","md5sum","nl","numfmt","od","paste","ptx","pr","sha1sum","sha224sum","sha256sum","sha384sum","sha512sum","shuf","sort","split","sum","tac","tail","tr","tsort","unexpand","uniq","wc","arch","basename","chroot","date","dirname","du","echo","env","expr","factor","groups","hostid","id","link","logname","nice","nohup","nproc","pathchk","pinky","printenv","printf","pwd","readlink","runcon","seq","sleep","stat","stdbuf","stty","tee","test","timeout","tty","uname","unlink","uptime","users","who","whoami","yes"];return{name:"Bash",aliases:["sh","zsh"],keywords:{$pattern:/\b[a-z][a-z0-9._-]+\b/,keyword:P,literal:R,built_in:[...H,...G,"set","shopt",...Z,...se]},contains:[L,e.SHEBANG(),A,O,o,c,B,u,h,f,E,a]}}function Vs(e){let t=e.regex;return{name:"Diff",aliases:["patch"],contains:[{className:"meta",relevance:10,match:t.either(/^@@ +-\d+,\d+ +\+\d+,\d+ +@@/,/^@@ +-\d+ +\+\d+,\d+ +@@/,/^@@ +-\d+,\d+ +\+\d+ +@@/,/^@@ +-\d+ +\+\d+ +@@/,/^\*\*\* +\d+,\d+ +\*\*\*\*$/,/^--- +\d+,\d+ +----$/)},{className:"comment",variants:[{begin:t.either(/Index: /,/^index/,/={3,}/,/^-{3}/,/^\*{3} /,/^\+{3}/,/^diff --git/),end:/$/},{match:/^\*{15}$/}]},{className:"addition",begin:/^\+/,end:/$/},{className:"deletion",begin:/^-/,end:/$/},{className:"addition",begin:/^!/,end:/$/}]}}var Un="[A-Za-z$_][0-9A-Za-z$_]*",Ws=["as","in","of","if","for","while","finally","var","new","function","do","return","void","else","break","catch","instanceof","with","throw","case","default","try","switch","continue","typeof","delete","let","yield","const","class","debugger","async","await","static","import","from","export","extends","using"],Ks=["true","false","null","undefined","NaN","Infinity"],Zn=["Object","Function","Boolean","Symbol","Math","Date","Number","BigInt","String","RegExp","Array","Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Int32Array","Uint16Array","Uint32Array","BigInt64Array","BigUint64Array","Set","Map","WeakSet","WeakMap","ArrayBuffer","SharedArrayBuffer","Atomics","DataView","JSON","Promise","Generator","GeneratorFunction","AsyncFunction","Reflect","Proxy","Intl","WebAssembly"],Xn=["Error","EvalError","InternalError","RangeError","ReferenceError","SyntaxError","TypeError","URIError"],Qn=["setInterval","setTimeout","clearInterval","clearTimeout","require","exports","eval","isFinite","isNaN","parseFloat","parseInt","decodeURI","decodeURIComponent","encodeURI","encodeURIComponent","escape","unescape"],Js=["arguments","this","super","console","window","document","localStorage","sessionStorage","module","self","global"],Ys=[].concat(Qn,Zn,Xn);function Zs(e){let t=e.regex,a=(ne,{after:Ue})=>{let Xe="</"+ne[0].slice(1);return ne.input.indexOf(Xe,Ue)!==-1},r=Un,i={begin:"<>",end:"</>"},o=/<[A-Za-z0-9\\._:-]+\s*\/>/,c={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(ne,Ue)=>{let Xe=ne[0].length+ne.index,Se=ne.input[Xe];if(Se==="<"||Se===","){Ue.ignoreMatch();return}Se===">"&&(a(ne,{after:Xe})||Ue.ignoreMatch());let Qe,mt=ne.input.substring(Xe);if(Qe=mt.match(/^\s*=/)){Ue.ignoreMatch();return}if((Qe=mt.match(/^\s+extends\s+/))&&Qe.index===0){Ue.ignoreMatch();return}}},u={$pattern:Un,keyword:Ws,literal:Ks,built_in:Ys,"variable.language":Js},h="[0-9](_?[0-9])*",f=`\\.(${h})`,E="0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",O={className:"number",variants:[{begin:`(\\b(${E})((${f})|\\.)?|(${f}))[eE][+-]?(${h})\\b`},{begin:`\\b(${E})\\b((${f})\\b|\\.)?|(${f})\\b`},{begin:"\\b(0|[1-9](_?[0-9])*)n\\b"},{begin:"\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"},{begin:"\\b0[bB][0-1](_?[0-1])*n?\\b"},{begin:"\\b0[oO][0-7](_?[0-7])*n?\\b"},{begin:"\\b0[0-7]+n?\\b"}],relevance:0},_={className:"subst",begin:"\\$\\{",end:"\\}",keywords:u,contains:[]},L={begin:".?html`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,_],subLanguage:"xml"}},A={begin:".?css`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,_],subLanguage:"css"}},P={begin:".?gql`",end:"",starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,_],subLanguage:"graphql"}},R={className:"string",begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,_]},B={className:"comment",variants:[e.COMMENT(/\/\*\*(?!\/)/,"\\*/",{relevance:0,contains:[{begin:"(?=@[A-Za-z]+)",relevance:0,contains:[{className:"doctag",begin:"@[A-Za-z]+"},{className:"type",begin:"\\{",end:"\\}",excludeEnd:!0,excludeBegin:!0,relevance:0},{className:"variable",begin:r+"(?=\\s*(-)|$)",endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},H=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,L,A,P,R,{match:/\$\d+/},O];_.contains=H.concat({begin:/\{/,end:/\}/,keywords:u,contains:["self"].concat(H)});let G=[].concat(B,_.contains),Z=G.concat([{begin:/(\s*)\(/,end:/\)/,keywords:u,contains:["self"].concat(G)}]),se={className:"params",begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:u,contains:Z},st={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,"(",t.concat(/\./,r),")*")],scope:{1:"keyword",3:"title.class",5:"keyword",7:"title.class.inherited"}},{match:[/class/,/\s+/,r],scope:{1:"keyword",3:"title.class"}}]},oe={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:"title.class",keywords:{_:[...Zn,...Xn]}},Ye={label:"use_strict",className:"meta",relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},ft={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:"keyword",3:"title.function"},label:"func.def",contains:[se],illegal:/%/},Ze={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:"variable.constant"};function le(ne){return t.concat("(?!",ne.join("|"),")")}let Ce={match:t.concat(/\b/,le([...Qn,"super","import","await"].map(ne=>`${ne}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:"title.function",relevance:0},ot={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:"prototype",className:"property",relevance:0},Ot={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:"keyword",3:"title.function"},contains:[{begin:/\(\)/},se]},$e="(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|"+e.UNDERSCORE_IDENT_RE+")\\s*=>",Fe={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead($e)],keywords:"async",className:{1:"keyword",3:"title.function"},contains:[se]};return{name:"JavaScript",aliases:["js","jsx","mjs","cjs"],keywords:u,exports:{PARAMS_CONTAINS:Z,CLASS_REFERENCE:oe},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:"shebang",binary:"node",relevance:5}),Ye,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,L,A,P,R,B,{match:/\$\d+/},O,oe,{scope:"attr",match:r+t.lookahead(":"),relevance:0},Fe,{begin:"("+e.RE_STARTERS_RE+"|\\b(case|return|throw)\\b)\\s*",keywords:"return throw case",relevance:0,contains:[B,e.REGEXP_MODE,{className:"function",begin:$e,returnBegin:!0,end:"\\s*=>",contains:[{className:"params",variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:u,contains:Z}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:o},{begin:c.begin,"on:begin":c.isTrulyOpeningTag,end:c.end}],subLanguage:"xml",contains:[{begin:c.begin,end:c.end,skip:!0,contains:["self"]}]}]},ft,{beginKeywords:"while if switch catch for"},{begin:"\\b(?!function)"+e.UNDERSCORE_IDENT_RE+"\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",returnBegin:!0,label:"func.def",contains:[se,e.inherit(e.TITLE_MODE,{begin:r,className:"title.function"})]},{match:/\.\.\./,relevance:0},ot,{match:"\\$"+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:"title.function"},contains:[se]},Ce,Ze,st,Ot,{match:/\$[(.]/}]}}var Xs="([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity",Qs={scope:"number",match:Xs,relevance:0};function eo(e){let t={className:"attr",begin:/(("(\\.|[^\\"\r\n])*")|('(\\.|[^\\'\r\n])*'))(?=\s*:)/,relevance:1.01},a={match:/[{}[\],:]/,className:"punctuation",relevance:0},r=["true","false","null"],i={scope:"literal",beginKeywords:r.join(" ")};return{name:"JSON",aliases:["jsonc","json5"],keywords:{literal:r},contains:[t,a,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,i,Qs,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE],illegal:"\\S"}}function to(e){let t=e.regex,a={begin:/<\/?[A-Za-z_]/,end:">",subLanguage:"xml",relevance:0},r={match:/^ {0,3}([-*_])[ \t]*(?:\1[ \t]*){2,}$/},i={className:"code",variants:[{begin:"(`{3,})[^`](.|\\n)*?\\1`*[ ]*"},{begin:"(~{3,})[^~](.|\\n)*?\\1~*[ ]*"},{begin:"```",end:"```+[ ]*$"},{begin:"~~~",end:"~~~+[ ]*$"},{begin:"`.+?`"},{begin:"(?=^( {4}|\\t))",contains:[{begin:"^( {4}|\\t)",end:"(\\n)$"}],relevance:0}]},o={className:"bullet",begin:"^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)",end:"\\s+",excludeEnd:!0},c={begin:/^\[[^\n]+\]:/,returnBegin:!0,contains:[{className:"symbol",begin:/\[/,end:/\]/,excludeBegin:!0,excludeEnd:!0},{className:"link",begin:/:\s*/,end:/$/,excludeBegin:!0}]},u=/[A-Za-z][A-Za-z0-9+.-]*/,h={variants:[{begin:/\[.+?\]\[.*?\]/,relevance:0},{begin:/\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,relevance:2},{begin:t.concat(/\[.+?\]\(/,u,/:\/\/.*?\)/),relevance:2},{begin:/\[.+?\]\([./?&#].*?\)/,relevance:1},{begin:/\[.*?\]\(.*?\)/,relevance:0}],returnBegin:!0,contains:[{match:/\[(?=\])/},{className:"string",relevance:0,begin:"\\[",end:"\\]",excludeBegin:!0,returnEnd:!0},{className:"link",relevance:0,begin:"\\]\\(",end:"\\)",excludeBegin:!0,excludeEnd:!0},{className:"symbol",relevance:0,begin:"\\]\\[",end:"\\]",excludeBegin:!0,excludeEnd:!0}]},f={className:"strong",contains:[],variants:[{begin:/_{2}(?!\s)/,end:/_{2}/},{begin:/\*{2}(?!\s)/,end:/\*{2}/}]},E={className:"emphasis",contains:[],variants:[{begin:/\*(?![*\s])/,end:/\*/},{begin:/_(?![_\s])/,end:/_/,relevance:0}]},O=e.inherit(f,{contains:[]}),_=e.inherit(E,{contains:[]});f.contains.push(_),E.contains.push(O);let L=[a,h];return[f,E,O,_].forEach(A=>{A.contains=A.contains.concat(L)}),L=L.concat(f,E),{name:"Markdown",aliases:["md","mkdown","mkd"],contains:[{className:"section",variants:[{begin:"^#{1,6}",end:"$",contains:L},{begin:"(?=^.+?\\n[=-]{2,}$)",contains:[{begin:"^[=-]*$"},{begin:"^",end:"\\n",contains:L}]}]},a,o,r,f,E,{className:"quote",begin:"^>\\s+",contains:L,end:"$"},i,h,c,{scope:"literal",match:/&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/}]}}function ao(e){return{name:"Plain text",aliases:["text","txt"],disableAutodetect:!0}}function ro(e){let t=e.regex,a=new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*","u"),r=["and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","lazy","match","nonlocal|10","not","or","pass","raise","return","try","while","with","yield"],i={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:r,built_in:["__import__","abs","aiter","all","anext","any","ascii","bin","bool","breakpoint","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozendict","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","sentinel","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],literal:["__debug__","Ellipsis","False","None","NotImplemented","True"],type:["Any","Callable","Coroutine","Dict","List","Literal","Generic","Optional","Sequence","Set","Tuple","Type","Union"]},o={className:"meta",begin:/^(>>>|\.\.\.) /},c={className:"subst",begin:/\{/,end:/\}/,keywords:i,illegal:/#/},u={begin:/\{\{/,relevance:0},h={className:"string",contains:[e.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,o],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,o],relevance:10},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,o,u,c]},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,o,u,c]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,end:/"/},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])'/,end:/'/,contains:[e.BACKSLASH_ESCAPE,u,c]},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,u,c]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},f="[0-9](_?[0-9])*",E=`(\\b(${f}))?\\.(${f})|\\b(${f})\\.`,O=`\\b|${r.join("|")}`,_={className:"number",relevance:0,variants:[{begin:`(\\b(${f})|(${E}))[eE][+-]?(${f})[jJ]?(?=${O})`},{begin:`(${E})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${O})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${O})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${O})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${O})`},{begin:`\\b(${f})[jJ](?=${O})`}]},L={className:"comment",begin:t.lookahead(/# type:/),end:/$/,keywords:i,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},A={className:"params",variants:[{className:"",begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:i,contains:["self",o,_,h,e.HASH_COMMENT_MODE]}]};return c.contains=[h,_,o],{name:"Python",aliases:["py","gyp","ipython"],unicodeRegex:!0,keywords:i,illegal:/(<\/|\?)|=>/,contains:[o,_,{scope:"variable.language",match:/\bself\b/},{beginKeywords:"if",relevance:0},{match:/\bor\b/,scope:"keyword"},h,L,e.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,a],scope:{1:"keyword",3:"title.function"},contains:[A]},{variants:[{match:[/\bclass/,/\s+/,a,/\s*/,/\(\s*/,a,/\s*\)/]},{match:[/\bclass/,/\s+/,a]}],scope:{1:"keyword",3:"title.class",6:"title.class.inherited"}},{className:"meta",begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[_,A,h]}]}}function no(e){return{name:"Shell Session",aliases:["console","shellsession"],contains:[{className:"meta.prompt",begin:/^\s{0,3}[./~\w\d[\]()@-]*[>%$#][ ]?/,starts:{end:/[^\\](?=\s*$)/,subLanguage:"bash"}}]}}function io(e){let t=e.regex,a=t.concat(/[\p{L}_]/u,t.optional(/[\p{L}0-9_.-]*:/u),/[\p{L}0-9_.-]*/u),r=/[\p{L}0-9._:-]+/u,i={className:"symbol",begin:/&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/},o={begin:/\s/,contains:[{className:"keyword",begin:/#?[a-z_][a-z1-9_-]+/,illegal:/\n/}]},c=e.inherit(o,{begin:/\(/,end:/\)/}),u=e.inherit(e.APOS_STRING_MODE,{className:"string"}),h=e.inherit(e.QUOTE_STRING_MODE,{className:"string"}),f={endsWithParent:!0,illegal:/</,relevance:0,contains:[{className:"attr",begin:r,relevance:0},{begin:/=\s*/,relevance:0,contains:[{className:"string",endsParent:!0,variants:[{begin:/"/,end:/"/,contains:[i]},{begin:/'/,end:/'/,contains:[i]},{begin:/[^\s"'=<>`]+/}]}]}]};return{name:"HTML, XML",aliases:["html","xhtml","rss","atom","xjb","xsd","xsl","plist","wsf","svg"],case_insensitive:!0,unicodeRegex:!0,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,relevance:10,contains:[o,h,u,c,{begin:/\[/,end:/\]/,contains:[{className:"meta",begin:/<![a-z]/,end:/>/,contains:[o,c,h,u]}]}]},e.COMMENT(/<!--/,/-->/,{relevance:10}),{begin:/<!\[CDATA\[/,end:/\]\]>/,relevance:10},i,{className:"meta",end:/\?>/,variants:[{begin:/<\?xml/,relevance:10,contains:[h]},{begin:/<\?[a-z][a-z0-9]+/}]},{className:"tag",begin:/<style(?=\s|>)/,end:/>/,keywords:{name:"style"},contains:[f],starts:{end:/<\/style>/,returnEnd:!0,subLanguage:"css"}},{className:"tag",begin:/<script(?=\s|>)/,end:/>/,keywords:{name:"script"},contains:[f],starts:{end:/<\/script>/,returnEnd:!0,subLanguage:"javascript"}},{className:"tag",begin:/<>|<\/>/},{className:"tag",begin:t.concat(/</,t.lookahead(t.concat(a,t.either(/\/>/,/>/,/\s/)))),end:/\/?>/,contains:[{className:"name",begin:a,relevance:0,starts:f}]},{className:"tag",begin:t.concat(/<\//,t.lookahead(t.concat(a,/>/))),contains:[{className:"name",begin:a,relevance:0},{begin:/>/,relevance:0,endsParent:!0}]}]}}function so(e){let t="true false yes no null",a="[\\w#;/?:@&=+$,.~*'()[\\]]+",r={className:"attr",variants:[{begin:/[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/},{begin:/"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/},{begin:/'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/}]},i={className:"template-variable",variants:[{begin:/\{\{/,end:/\}\}/},{begin:/%\{/,end:/\}/}]},o={className:"string",relevance:0,begin:/'/,end:/'/,contains:[{match:/''/,scope:"char.escape",relevance:0}]},c={className:"string",relevance:0,variants:[{begin:/"/,end:/"/},{begin:/\S+/}],contains:[e.BACKSLASH_ESCAPE,i]},u=e.inherit(c,{variants:[{begin:/'/,end:/'/,contains:[{begin:/''/,relevance:0}]},{begin:/"/,end:/"/},{begin:/[^\s,{}[\]]+/}]}),h={className:"number",begin:"\\b[0-9]{4}(-[0-9][0-9]){0,2}([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?(\\.[0-9]*)?([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?\\b"},f={end:",",endsWithParent:!0,excludeEnd:!0,keywords:t,relevance:0},E={begin:/\{/,end:/\}/,contains:[f],illegal:"\\n",relevance:0},O={begin:"\\[",end:"\\]",contains:[f],illegal:"\\n",relevance:0},_=[r,{className:"meta",begin:"^---\\s*$",relevance:10},{className:"string",begin:"[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"},{begin:"<%[%=-]?",end:"[%-]?%>",subLanguage:"ruby",excludeBegin:!0,excludeEnd:!0,relevance:0},{className:"type",begin:"!\\w+!"+a},{className:"type",begin:"!<"+a+">"},{className:"type",begin:"!"+a},{className:"type",begin:"!!"+a},{className:"meta",begin:"&"+e.UNDERSCORE_IDENT_RE+"$"},{className:"meta",begin:"\\*"+e.UNDERSCORE_IDENT_RE+"$"},{className:"bullet",begin:"-(?=[ ]|$)",relevance:0},e.HASH_COMMENT_MODE,{beginKeywords:t,keywords:{literal:t}},h,{className:"number",begin:e.C_NUMBER_RE+"\\b",relevance:0},E,O,o,c],L=[..._];return L.pop(),L.push(u),f.contains=L,{name:"YAML",case_insensitive:!0,aliases:["yml"],contains:_}}var dl=Object.freeze({"1c":"",abnf:"",accesslog:"",actionscript:"as",ada:"",angelscript:"asc",apache:"apacheconf",applescript:"osascript",arcade:"",arduino:"ino",armasm:"arm",asciidoc:"adoc",aspectj:"",autohotkey:"ahk",autoit:"",avrasm:"",awk:"",axapta:"x++",bash:"sh zsh",basic:"",bnf:"",brainfuck:"bf",c:"h",cal:"",capnproto:"capnp",ceylon:"",clean:"dcl icl",clojure:"clj edn","clojure-repl":"",cmake:"cmake.in",coffeescript:"coffee cson iced",coq:"",cos:"cls",cpp:"c++ cc cxx h++ hh hpp hxx",crmsh:"crm pcmk",crystal:"cr",csharp:"c# cs",csp:"",css:"",d:"",dart:"",delphi:"dfm dpr pas pascal",diff:"patch",django:"jinja",dns:"bind zone",dockerfile:"docker",dos:"bat batch cmd",dsconfig:"",dts:"",dust:"dst",ebnf:"",elixir:"ex exs",elm:"",erb:"",erlang:"erl","erlang-repl":"",excel:"xls xlsx",fix:"",flix:"",fortran:"f90 f95",freedesktop:"desktop systemd",fsharp:"f# fs",gams:"gms",gauss:"gss",gcode:"nc",gherkin:"feature",glsl:"",gml:"",go:"golang",golo:"",gradle:"",graphql:"gql",groovy:"",haml:"",handlebars:"hbs html.handlebars html.hbs htmlbars",haskell:"hs",haxe:"hx",hsp:"",http:"https",hy:"hylang",inform7:"i7",ini:"toml",irpf90:"",isbl:"",java:"jsp",javascript:"cjs js jsx mjs","jboss-cli":"wildfly-cli",json:"json5 jsonc",julia:"","julia-repl":"jldoctest",kotlin:"kt ktm kts ktx",lasso:"lassoscript ls",latex:"tex",ldif:"",leaf:"",less:"",lisp:"",livecodeserver:"",livescript:"ls",llvm:"",lsl:"",lua:"pluto",makefile:"mak make mk",markdown:"md mkd mkdown",mathematica:"mma wl",matlab:"",maxima:"",mel:"",mercury:"m moo",mipsasm:"mips",mizar:"",mojolicious:"",monkey:"",moonscript:"moon",n1ql:"",nestedtext:"nt",nginx:"nginxconf",nim:"",nix:"nixos","node-repl":"",nsis:"",objectivec:"mm obj-c obj-c++ objc objective-c++",ocaml:"ml",openscad:"scad",oxygene:"",parser3:"",perl:"pl pm",pf:"pf.conf",pgsql:"postgres postgresql",php:"","php-template":"",plaintext:"text txt",pony:"",powershell:"ps ps1 pwsh",processing:"pde",profile:"",prolog:"",properties:"",protobuf:"proto",puppet:"pp",purebasic:"pb pbi",python:"gyp ipython py","python-repl":"pycon",q:"k kdb",qml:"qt",r:"",reasonml:"re",rib:"",roboconf:"graph instances",routeros:"mikrotik",rsl:"",ruby:"gemspec irb podspec rb thor",ruleslanguage:"",rust:"rs",sas:"",scala:"",scheme:"scm",scilab:"sci",scss:"",shell:"console shellsession",smali:"",smalltalk:"st",sml:"ml",sqf:"",sql:"",stan:"stanfuncs",stata:"ado do",step21:"p21 step stp",stylus:"styl",subunit:"",swift:"",taggerscript:"",tap:"",tcl:"tk",thrift:"",tp:"",twig:"craftcms",typescript:"cts mts ts tsx",vala:"",vbnet:"vb",vbscript:"vbs","vbscript-html":"",verilog:"sv svh v",vhdl:"",vim:"",wasm:"",wren:"",x86asm:"",xl:"tao",xml:"atom html plist rss svg wsf xhtml xjb xsd xsl",xquery:"xpath xq xqm",yaml:"yml",zephir:"zep"}),oo={bash:Gs,diff:Vs,javascript:Zs,json:eo,markdown:to,plaintext:ao,python:ro,shell:no,xml:io,yaml:so};for(let[e,t]of Object.entries(oo))Fa.registerLanguage(e,t);Fa.configure({ignoreUnescapedHTML:!0,throwUnescapedHTML:!1});var lo=1e4;function co(e){return!!Fa.getLanguage(e)}function uo(e){for(let t=0;t<e.length;){let a=e.indexOf(`
`,t),r=a===-1?e.length:a;if(r-t>lo)return!0;t=r+1}return!1}function ho(e,t){if(t==="plaintext"||!co(t)||uo(e)){let r=document.createDocumentFragment();return r.append(document.createTextNode(e)),r}let a=Fa.highlight(e,{language:t,ignoreIllegals:!0});return qs(a.value)}function po(e){let t=[],a=[],r=document.createDocumentFragment(),i=r,o=()=>{t.push(r),r=document.createDocumentFragment(),i=r;for(let u of a){let h=u.cloneNode(!1);i.appendChild(h),i=h}},c=u=>{if(u.nodeType===Node.TEXT_NODE){(u.nodeValue??"").split(`
`).forEach((f,E)=>{E>0&&o(),f&&i.appendChild(document.createTextNode(f))});return}if(u.nodeType!==Node.ELEMENT_NODE)return;let h=u;i.appendChild(h.cloneNode(!1)),i=i.lastChild,a.push(h);for(let f of Array.from(h.childNodes))c(f);a.pop(),i=i.parentNode};for(let u of Array.from(e.childNodes))c(u);return t.push(r),t}var go=1e3,Hn=200;function fo(e){let t=[],a=[];for(let r of e)r.startsWith("@@")?(t.push("hunk"),a.push(r)):/^(?:\+\+\+|---)(?: |$)|^diff |^index /.test(r)?(t.push("meta"),a.push(r)):r.startsWith("+")?(t.push("added"),a.push(r.slice(1))):r.startsWith("-")?(t.push("removed"),a.push(r.slice(1))):(t.push("context"),a.push(r.startsWith(" ")?r.slice(1):r));return{kinds:t,code:a}}function mo(e,t){let a=(e.endsWith(`
`)&&!t.trailingNewline?e.slice(0,-1):e).split(`
`),r=null;if(t.diff){let R=fo(a);r=R.kinds,a=R.code}let i=a.join(`
`),o=i.length>t.highlightLimit,c=o||t.language==="plaintext",u=c?null:po(ho(i,t.language)),h=c?i.split(`
`):null,f=u?u.length:h.length,E=t.startLine+f-1,O=Math.max(String(t.startLine).length,String(E).length),_=y("pre",{class:"code",part:"code"});_.style.setProperty("--_digits",String(O));let L=R=>{let B=t.startLine+R,H=r?.[R],G=y("span",{class:"line",part:"line",attrs:{"data-line":B}});if(t.highlightRanges.length&&bn(B,t.highlightRanges)&&(G.classList.add("highlighted"),G.setAttribute("part","line line-highlighted")),H&&H!=="context"&&G.classList.add(H),t.lineNumbers&&G.append(y("span",{class:"gutter",part:"gutter line-number",attrs:{"aria-hidden":"true","data-n":B}})),r){let se=H==="added"?t.diffLabels?.added:H==="removed"?t.diffLabels?.removed:"";G.append(y("span",{class:"sign"},se?y("span",{class:"sr-only",text:`${se}: `}):null))}let Z=y("span",{class:"content"});return u?Z.append(u[R]):h?.[R]&&Z.append(h[R]),R<f-1&&Z.append(`
`),G.append(Z),G},A=(R,B,H)=>{let G=document.createDocumentFragment();for(let Z=B;Z<H;Z+=1)G.appendChild(L(Z));R.appendChild(G)},P=document.createDocumentFragment();if(t.chunk!==!1&&f>go)for(let R=0;R<f;R+=Hn){let B=Math.min(f,R+Hn),H=y("span",{class:"chunk",attrs:{"data-first":t.startLine+R,"data-count":B-R}});H.style.setProperty("--_chunk-lines",String(B-R)),P.append(H),R===0?A(H,R,B):(H.setAttribute("data-pending",""),En(H,()=>{H.removeAttribute("data-pending"),A(H,R,B)}))}else A(P,0,f);return _.append(P),{element:y("div",{class:"code-view"},_),code:_,lineCount:f,highlightSkipped:o}}var bo=class{constructor(e){this.steps=[{value:e,start:0,end:0}],this.index=0,this.lastKind="",this.lastTime=0,this.listeners=new Set}get canUndo(){return this.index>0}get canRedo(){return this.index<this.steps.length-1}get current(){return this.steps[this.index]}record(e,t){if(e.value===this.current.value)return;let a=Date.now(),r=(t==="insertText"||t.startsWith("delete"))&&t===this.lastKind&&a-this.lastTime<600&&!this.canRedo;this.steps.length=this.index+1,r&&this.index>0?this.steps[this.index]=e:(this.steps.push(e),this.index+=1),this.lastKind=t,this.lastTime=a,this.trim(),this.notify()}undo(){return this.canUndo?(this.index-=1,this.lastKind="",this.notify(),this.current):null}redo(){return this.canRedo?(this.index+=1,this.lastKind="",this.notify(),this.current):null}trim(){let e=this.steps.reduce((t,a)=>t+a.value.length,0);for(;this.steps.length>1&&(this.steps.length>300||e>2e7)&&this.index>0;)e-=this.steps.shift().value.length,this.index-=1}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e()}},vo=6e4,yo=250,$a="  ",Ua=class{constructor(e){this.options=e,this.text=e.text,this.tabReleased=!1,this.changedSinceFocus=!1,this.timer=void 0,this.textarea=y("textarea",{class:"editor-input",part:"editor",attrs:{"aria-label":e.label,placeholder:e.placeholder??null,spellcheck:"false",autocapitalize:"off",autocomplete:"off",autocorrect:"off",wrap:e.wrap?"soft":"off","data-focus-key":"editor"}}),this.textarea.value=e.text,this.history=e.history&&e.history.current.value===e.text?e.history:new bo(e.text),this.layer=this.buildLayer(e.text),this.element=y("div",{class:e.wrap?"editor wrap":"editor"},this.layer,this.textarea),this.textarea.addEventListener("input",t=>this.onInput(t.inputType||"other")),this.textarea.addEventListener("beforeinput",t=>{(t.inputType==="historyUndo"||t.inputType==="historyRedo")&&(t.preventDefault(),t.inputType==="historyUndo"?this.undo():this.redo())}),this.textarea.addEventListener("keydown",t=>this.onKeyDown(t)),this.textarea.addEventListener("focus",()=>{this.changedSinceFocus=!1}),this.textarea.addEventListener("blur",()=>{this.changedSinceFocus&&e.onChange?.(this.text)})}buildLayer(e){let t=mo(e,{language:this.options.language,lineNumbers:this.options.lineNumbers,startLine:1,highlightRanges:this.options.highlightRanges??[],diff:!1,highlightLimit:this.options.highlightLimit,trailingNewline:!0,chunk:!1});return t.element.classList.add("editor-layer"),t.element.setAttribute("aria-hidden","true"),t.element}refresh(){clearTimeout(this.timer);let e=this.buildLayer(this.text);this.layer.replaceWith(e),this.layer=e,this.element.classList.remove("pending"),this.align()}align(){let e=this.layer.querySelector(".gutter"),t=e?e.getBoundingClientRect().width:0;this.element.style.setProperty("--_editor-gutter",`${t}px`)}setHighlightRanges(e){this.options.highlightRanges=e,this.refresh()}onInput(e){this.text=this.textarea.value.replace(/\r\n?/g,`
`),this.changedSinceFocus=!0,this.history.record({value:this.text,start:this.textarea.selectionStart,end:this.textarea.selectionEnd},e),this.text.length<=vo?this.refresh():(this.element.classList.add("pending"),clearTimeout(this.timer),this.timer=setTimeout(()=>this.refresh(),yo)),this.options.onInput(this.text)}onKeyDown(e){let t=e.ctrlKey||e.metaKey,a=e.key.toLowerCase();if(t&&!e.altKey&&(a==="z"||a==="y")){e.preventDefault(),a==="y"||e.shiftKey?this.redo():this.undo();return}if(e.key==="Escape"){this.tabReleased=!0;return}if(e.key==="Tab"&&!this.tabReleased&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault(),e.shiftKey?this.outdent():this.indent();return}if(e.key!=="Tab"&&(this.tabReleased=!1),e.key==="Enter"&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey&&!e.isComposing){let{value:r,selectionStart:i}=this.textarea,o=r.lastIndexOf(`
`,i-1)+1,c=/^[ \t]*/.exec(r.slice(o,i))?.[0]??"";c&&(e.preventDefault(),this.insert(`
${c}`))}}indent(){let{value:e,selectionStart:t,selectionEnd:a}=this.textarea;if(t===a||!e.slice(t,a).includes(`
`)){this.insert($a);return}let r=e.lastIndexOf(`
`,t-1)+1,i=e.slice(r,a),o=i.replace(/^/gm,$a);this.replaceRange(r,a,o),this.textarea.setSelectionRange(t+$a.length,a+(o.length-i.length))}outdent(){let{value:e,selectionStart:t,selectionEnd:a}=this.textarea,r=e.lastIndexOf(`
`,t-1)+1,i=e.slice(r,a),o=new RegExp(`^(?:\\t| {1,${$a.length}})`,"gm"),c=(/^(?:\t| {1,2})/.exec(i)?.[0]??"").length,u=i.replace(o,"");u!==i&&(this.replaceRange(r,a,u),this.textarea.setSelectionRange(Math.max(r,t-c),a-(i.length-u.length)))}insert(e){this.textarea.focus(),document.execCommand?.("insertText",!1,e)||(this.textarea.setRangeText(e,this.textarea.selectionStart,this.textarea.selectionEnd,"end"),this.onInput("insertText"))}replaceRange(e,t,a){this.textarea.setSelectionRange(e,t),this.insert(a)}undo(){this.restore(this.history.undo())}redo(){this.restore(this.history.redo())}restore(e){e&&(this.textarea.value=e.value,this.textarea.focus(),this.textarea.setSelectionRange(e.start,e.end),this.text=e.value,this.changedSinceFocus=!0,this.refresh(),this.options.onInput(this.text))}destroy(){clearTimeout(this.timer)}};/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.4.17 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.4.17/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*//*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var xo=200,wo=[["year",31536e3],["month",2592e3],["day",86400],["hour",3600],["minute",60],["second",1]],ei=class extends za{static editorLanguage="json";constructor(){super(),this.editor=null,this.previewTimer=void 0}get now(){let e=this.getAttribute("now")?.trim();if(e){let t=/^\d+$/.test(e)?Number(e)*1e3:Date.parse(e);if(Math.abs(t)<=864e13)return t}return Date.now()}flag(e){return ut(this.getAttribute(e))!==!1}relativeTime(e){let t=Math.round((e-this.now)/1e3),[a,r]=wo.find(([,o])=>Math.abs(t)>=o)??["second",1],i=Math.round(t/r);try{return new Intl.RelativeTimeFormat(this.locale,{numeric:"auto"}).format(i,a)}catch{return`${i} ${a}`}}formatDate(e,t={dateStyle:"medium",timeStyle:"short"}){try{return new Intl.DateTimeFormat(this.locale,t).format(e)}catch{return new Date(e).toISOString()}}previewPanel(e,t){let a=y("div",{class:"panel",attrs:{id:t}});if(!this.editing)return a.append(e),{panel:a,history:[]};let r=this.createEditor();return a.classList.add("data-edit"),a.append(y("div",{class:"body editor-body",part:"body source"},r.element),e),{panel:a,history:this.historyButtons(r)}}frameWith(e,t,a,{file:r,download:i=!0,badge:o="JSON"}){let{panel:c,history:u}=this.previewPanel(t,a);e.append(...this.chrome({badge:o,actions:[...u,this.editToggleButton(),this.fullscreenButton(),i&&this.feature("download")?this.downloadButton(()=>this.text??"",this.downloadName(r),"application/json"):null,this.feature("copy")?this.copyButton(()=>this.text??""):null]}),c),this.editor?.align()}dataNotice(e){return Kt(e.error==="json"?this.t("jsonInvalid",{message:e.message}):this.t("dataNoList",{keys:e.message}))}createEditor(){this.editor?.destroy();let e=this.constructor;return this.editor=new Ua({text:this.text??"",language:e.editorLanguage,lineNumbers:!1,wrap:!0,highlightLimit:de().highlightLimit,label:this.heading||this.t("editor"),placeholder:this.getAttribute("placeholder")??void 0,onInput:t=>this.edited(t),onChange:t=>xe(this,ge.CHANGE,{value:t}),history:this.editHistory??void 0}),this.editor}contentEdited(){clearTimeout(this.previewTimer),this.previewTimer=setTimeout(()=>this.render(),xo)}};/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var Ha=`/*
 * Code view: used by <vt-code>, the Markdown source tab and the JSON raw view.
 */
.code-view {
  position: relative;
}

.code {
  display: grid;
  width: max-content;
  min-width: 100%;
  margin: 0;
  padding: var(--_space-3) 0;
  color: var(--_code-fg);
  font-family: var(--_font-mono);
  font-size: var(--_font-size);
  font-variant-ligatures: var(--vt-font-ligatures, none);
  line-height: var(--_line-height);
  tab-size: var(--_tab-size);
}

.wrap .code {
  width: auto;
}

.line {
  display: flex;
  min-width: 0;
}

/* Long code: off-screen blocks of lines skip layout and paint. */
.chunk.revealed {
  content-visibility: visible;
}

.chunk {
  display: block;
  content-visibility: auto;
  contain-intrinsic-block-size: auto
    calc(var(--_chunk-lines) * var(--_font-size) * var(--_line-height));
}

/* A block whose lines are not built yet keeps the height they will take. */
.chunk[data-pending] {
  block-size: calc(var(--_chunk-lines) * var(--_font-size) * var(--_line-height));
}

.gutter {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--_digits, 2) * 1ch + 2 * var(--_space-3));
  padding: 0 var(--_space-3);
  border-right: 1px solid color-mix(in srgb, var(--_code-gutter) 35%, transparent);
  background: var(--_code-bg-solid);
  color: var(--_code-gutter);
  font-size: var(--_font-size-small);
  line-height: calc(var(--_font-size) * var(--_line-height));
  font-variant-numeric: tabular-nums;
  text-align: right;
  user-select: none;
  -webkit-user-select: none;
}

.gutter::before {
  content: attr(data-n);
}

.sign {
  flex: none;
  width: 2ch;
  padding-left: var(--_space-2);
  color: var(--_fg-muted);
  user-select: none;
  -webkit-user-select: none;
}

.content {
  flex: 1 1 auto;
  min-width: 0;
  padding: 0 var(--_space-4);
  white-space: pre;
}

.sign + .content {
  padding-left: var(--_space-1);
}

.wrap .content {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.line.highlighted {
  background: var(--_line-highlight);
}

.line.highlighted .gutter {
  box-shadow: inset 2px 0 0 var(--_accent);
  color: var(--_code-fg);
}

.line.added {
  background: var(--_diff-added);
}

.line.removed {
  background: var(--_diff-removed);
}

.line.added .sign::before {
  content: '+';
  color: var(--_success);
}

.line.removed .sign::before {
  content: '\\2212';
  color: var(--_danger);
}

.line.hunk .content {
  color: var(--_info);
}

/* Collapsible: show the first N lines, fade the rest. */
.collapsed .code {
  max-height: calc(
    (var(--_collapse-lines) + 0.6) * var(--_font-size) * var(--_line-height) + var(--_space-3)
  );
  overflow: hidden;
}

.collapsed .code-view::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: calc(0.9 * var(--_font-size) * var(--_line-height));
  background: linear-gradient(transparent, var(--_code-bg-solid));
  pointer-events: none;
}

.more {
  display: flex;
  justify-content: center;
  padding: var(--_space-2);
  border-top: 1px solid var(--_border);
  background: var(--_surface);
}

/* ---------- Editor: a transparent textarea laid over the highlighted code ---------- */

.editor {
  position: relative;
  width: max-content;
  min-width: 100%;
}

.editor.wrap {
  width: auto;
}

.editor-layer {
  pointer-events: none;
}

/* Bold or italic tokens can shift characters in some fonts: keep the layer regular. */
.editor-layer .code * {
  font-style: inherit !important;
  font-weight: inherit !important;
}

/* An empty last line still needs its height under the caret. */
.editor-layer .content:empty::before {
  content: '\\200b';
}

.editor-input {
  position: absolute;
  top: 0;
  left: var(--_editor-gutter, 0px);
  width: calc(100% - var(--_editor-gutter, 0px));
  height: 100%;
  margin: 0;
  padding: var(--_space-3) var(--_space-4);
  overflow: hidden;
  border: 0;
  outline: none;
  background: transparent;
  color: transparent;
  -webkit-text-fill-color: transparent;
  caret-color: var(--_code-fg);
  font-family: var(--_font-mono);
  font-size: var(--_font-size);
  font-variant-ligatures: var(--vt-font-ligatures, none);
  line-height: var(--_line-height);
  tab-size: var(--_tab-size);
  white-space: pre;
  overflow-wrap: normal;
  resize: none;
}

.editor.wrap .editor-input {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.editor-input::selection {
  background: color-mix(in srgb, var(--_accent) 32%, transparent);
}

.editor-input::placeholder {
  color: var(--_fg-muted);
  -webkit-text-fill-color: var(--_fg-muted);
  opacity: 1;
}

/* Long text: plain text while typing, highlighting after a pause. */
.editor.pending .editor-input {
  color: var(--_fg);
  -webkit-text-fill-color: var(--_fg);
}

.editor.pending .editor-layer .content {
  visibility: hidden;
}

.body:has(.editor-input:focus) {
  outline: 2px solid var(--_accent);
  outline-offset: -2px;
}

.edit-status {
  display: flex;
  align-items: center;
  gap: var(--_space-2);
  padding: var(--_space-2) var(--_space-3);
  border-top: 1px solid var(--_border);
  background: var(--_surface);
  font-family: var(--_font-ui);
  font-size: var(--_font-size-small);
}

.edit-status.ok {
  color: var(--_success);
}

.edit-status.bad {
  color: var(--_danger);
}

.edit-status .icon {
  width: 14px;
  height: 14px;
  flex: none;
}
`;/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var _o=`/*
 * Key figures: tiles with a value, a change and a small line. Text stays in text colors, and a
 * change carries an arrow and a word as well as its color.
 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(var(--_columns, auto-fit), minmax(min(100%, 180px), 1fr));
  gap: var(--_space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.stats-tile {
  display: flex;
  flex-direction: column;
  gap: var(--_space-1);
  min-width: 0;
  padding: var(--_space-3) var(--_space-4);
  border: 1px solid var(--_border);
  border-radius: var(--_radius-sm);
}

.stats-tile a {
  color: var(--_accent-fg);
}

.stats-label {
  color: var(--_fg-muted);
  font: 500 var(--_font-size-ui) / 1.4 var(--_font-ui);
  overflow-wrap: anywhere;
}

.stats-tile a .stats-label {
  color: inherit;
}

.stats-value {
  color: var(--_fg);
  font: 700 28px / 1.2 var(--_font-ui);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.stats-change {
  display: inline-flex;
  align-items: flex-start;
  gap: 2px;
  color: var(--_fg-muted);
  font: 500 var(--_font-size-small) / 1.4 var(--_font-ui);
}

.stats-change .icon {
  flex: none;
  width: 14px;
  height: 14px;
  margin-top: 1px;
}

.stats-change.good {
  color: var(--_success);
}

.stats-change.bad {
  color: var(--_danger);
}

.stats-note {
  margin: 0;
  color: var(--_fg-muted);
  font: 400 var(--_font-size-small) / 1.45 var(--_font-ui);
}

/* ---------- Small line ---------- */

.stats-history {
  display: grid;
  gap: 2px;
  margin-top: var(--_space-1);
}

.stats-trend {
  border-radius: 2px;
  touch-action: pan-y;
}

.stats-trend:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 2px;
}

.stats-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.stats-line {
  fill: none;
  stroke: var(--_accent-fg);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
}

.stats-marker {
  fill: var(--_accent-fg);
  stroke: var(--_surface);
  stroke-width: 2;
}

.stats-guide {
  display: none;
  stroke: var(--_border-strong);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

.stats-trend.active .stats-guide {
  display: inline;
}

.stats-point {
  min-height: 1.4em;
  color: var(--_fg-muted);
  font: 400 var(--_font-size-small) / 1.4 var(--_font-ui);
  overflow-wrap: anywhere;
}
`,Eo=new Set(["number","compact","currency","percent","bytes","duration"]),Ao=500;function ko(e){if(!Array.isArray(e))return[];let t=[];for(let a of e.slice(0,Ao)){let r=Wt(Tt(a)?a.value??a.y:a);r!==null&&t.push({label:Tt(a)?Be(a.label??a.x,100):"",value:r})}return t}function So(e,t){let a=Wt(e.change??e.delta);if(a!==null)return a;let r=Wt(e.previous);return r===null||t===null||r===0?null:(t-r)/Math.abs(r)*100}function To(e){let t=Wt(e.value),a=Be(e.format,20).toLowerCase(),r=Wt(e.digits),i=Be(e.good,10).toLowerCase();return{label:yr(e,["label","name","title"],200),value:t,display:t===null?Be(e.value,100):"",format:Eo.has(a)?a:"number",unit:Be(e.unit,40),currency:/^[A-Za-z]{3}$/.test(Be(e.currency,3))?Be(e.currency,3).toUpperCase():"USD",digits:r!==null&&r>=0&&r<=6?Math.floor(r):null,change:So(e,t),good:i==="down"||i==="none"?i:"up",against:yr(e,["against","period","compare"],100),description:Be(e.description,500),url:wn(e.url??e.href),series:ko(e.series??e.history??e.trend??e.spark)}}function ti(e){let t=_n(e,["stats","items","metrics","kpis"]);return t.ok?{ok:!0,stats:t.items.map(To).filter(a=>a.label||a.value!==null)}:t}function No(e,t){return e===0||t==="none"?"neutral":e>0==(t==="up")?"good":"bad"}function Co(e,t,a,r){let i=e.map(u=>u.value),o=Math.min(...i),c=Math.max(...i)-o;return e.map((u,h)=>({x:e.length>1?r+h/(e.length-1)*(t-r*2):t/2,y:c?a-r-(u.value-o)/c*(a-r*2):a/2}))}var Oo=Object.freeze({statsUp:"Up {change}",statsDown:"Down {change}",statsFlat:"No change",statsAgainst:"{change} {against}",statsHistory:"History of {name}",statsPoint:"Point {n}",statsEmpty:"No figures to show."}),Ro=Object.freeze({statsUp:"En hausse de {change}",statsDown:"En baisse de {change}",statsFlat:"Sans changement",statsAgainst:"{change} {against}",statsHistory:"Historique de {name}",statsPoint:"Point {n}",statsEmpty:"Aucun chiffre \xE0 afficher."});Vr({en:Oo,fr:Ro});var Mo="http://www.w3.org/2000/svg",ai=240,jr=48,Lo=5;function qa(e,t){let a=document.createElementNS(Mo,e);for(let[r,i]of Object.entries(t))a.setAttribute(r,String(i));return a}var ri=class extends ei{static type="stats";static componentAttributes=Object.freeze(["columns","trend","changes"]);static presets={simple:{},full:{header:!0,dot:!0,copy:!0,download:!0,fullscreen:!0}};static styles=[ua,Ha,Pr,_o];constructor(){super(),this.panelId=ha("panel")}get stats(){let e=ti(this.text??"");return e.ok?e.stats:[]}renderContent(e){let t=ti(this.text??""),a=y("div",{class:"body data-body stats-body",part:"body"});if(!t.ok)a.append(this.dataNotice(t));else if(!t.stats.length)a.append(y("p",{class:"data-none",text:this.t("statsEmpty")}));else{let r=y("ul",{class:"stats-grid"},...t.stats.map((o,c)=>this.statView(o,c))),i=Number(this.getAttribute("columns"));Number.isInteger(i)&&i>=1&&i<=12&&r.style.setProperty("--_columns",String(i)),a.append(r)}this.frameWith(e,a,this.panelId,{file:"stats.json"})}statView(e,t){let a=y("span",{class:"stats-label",part:"label",text:e.label});return y("li",{class:"stats-tile",part:"stat"},e.url?y("a",{attrs:{href:e.url,rel:"noopener noreferrer"}},a):a,y("span",{class:"stats-value",part:"value",text:this.valueText(e,e.value)}),e.change!==null&&this.flag("changes")?this.changeView(e):null,e.series.length>1&&this.flag("trend")?this.trendView(e,t):null,e.description?y("p",{class:"stats-note",text:e.description}):null)}valueText(e,t){let a=t===null?e.display:this.formatValue(e,t);return e.unit?`${a} ${e.unit}`:a}formatValue(e,t){let a=e.digits===null?{}:{minimumFractionDigits:e.digits,maximumFractionDigits:e.digits};try{switch(e.format){case"compact":return this.number(t,{notation:"compact",maximumFractionDigits:1,...a});case"currency":return this.number(t,{style:"currency",currency:e.currency,...a});case"percent":return this.number(t/100,{style:"percent",maximumFractionDigits:1,...a});case"bytes":return this.bytes(t);case"duration":return this.duration(t);default:return this.number(t,a)}}catch{return String(t)}}number(e,t){return new Intl.NumberFormat(this.locale,t).format(e)}bytes(e){let t=["byte","kilobyte","megabyte","gigabyte","terabyte","petabyte"],a=Math.abs(e),r=Math.min(t.length-1,a<1?0:Math.floor(Math.log(a)/Math.log(1e3)));return this.number(e/1e3**r,{style:"unit",unit:t[r],unitDisplay:"short",maximumFractionDigits:1})}duration(e){let t=[["day",86400],["hour",3600],["minute",60],["second",1]],[a,r]=t.find(([,i])=>Math.abs(e)>=i)??t[3];return this.number(e/r,{style:"unit",unit:a,unitDisplay:"short",maximumFractionDigits:1})}changeView(e){let t=this.t,a=e.change,r=No(a,e.good),i=this.number(Math.abs(a)/100,{style:"percent",maximumFractionDigits:1}),o=t("statsFlat");return a>0?o=t("statsUp",{change:i}):a<0&&(o=t("statsDown",{change:i})),y("span",{class:`stats-change ${r}`,part:"change"},a?ht(a>0?"chevron-up":"chevron-down"):null,y("span",{text:e.against?t("statsAgainst",{change:o,against:e.against}):o}))}trendView(e,t){let a=this.t,{series:r}=e,i=Co(r,ai,jr,Lo),o=A=>`${r[A].label||a("statsPoint",{n:A+1})}: ${this.valueText(e,r[A].value)}`,c=r.length-1,u=qa("polyline",{class:"stats-line",points:i.map(A=>`${A.x.toFixed(1)},${A.y.toFixed(1)}`).join(" ")}),h=qa("line",{class:"stats-guide",y1:0,y2:jr,x1:0,x2:0}),f=qa("circle",{class:"stats-marker",r:4}),E=qa("svg",{class:"stats-svg",viewBox:`0 0 ${ai} ${jr}`,"aria-hidden":"true"});E.append(h,u,f);let O=y("span",{class:"stats-point"}),_=y("div",{class:"stats-trend",part:"trend",attrs:{role:"slider",tabindex:"0","data-focus-key":`trend-${t}`,"aria-label":a("statsHistory",{name:e.label}),"aria-valuemin":"0","aria-valuemax":String(r.length-1)}},E),L=(A,P=!0)=>{c=A,f.setAttribute("cx",String(i[A].x)),f.setAttribute("cy",String(i[A].y)),h.setAttribute("x1",String(i[A].x)),h.setAttribute("x2",String(i[A].x)),_.classList.toggle("active",P),_.setAttribute("aria-valuenow",String(A)),_.setAttribute("aria-valuetext",o(A)),O.textContent=P?o(A):"\xA0"};return L(c,!1),_.addEventListener("pointermove",A=>{let P=_.getBoundingClientRect(),R=P.width?(A.clientX-P.left)/P.width:1;L(Math.max(0,Math.min(r.length-1,Math.round(R*(r.length-1)))))}),_.addEventListener("pointerleave",()=>L(r.length-1,this.root.activeElement===_)),_.addEventListener("focus",()=>L(c)),_.addEventListener("blur",()=>L(r.length-1,!1)),_.addEventListener("keydown",A=>{let P=jo(A.key,c,r.length);P!==null&&(A.preventDefault(),L(P))}),y("div",{class:"stats-history"},_,O)}};function jo(e,t,a){return e==="ArrowLeft"||e==="ArrowDown"?Math.max(0,t-1):e==="ArrowRight"||e==="ArrowUp"?Math.min(a-1,t+1):e==="Home"?0:e==="End"?a-1:null}/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md *//*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */Ia(new URL("../",import.meta.url));customElements.get("vt-stats")||customElements.define("vt-stats",ri);/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var Bo=Object.freeze([",",";","	","|"]);function $o(e){let t=e.slice(0,2e4).split(/\r?\n/).slice(0,20).filter(i=>i.trim()),a=",",r=0;for(let i of Bo){let o=t.map(u=>Fo(u,i));if(!o.length||o[0]===0)continue;let c=o.filter(u=>u===o[0]).length/o.length*10+Math.min(o[0],10);c>r&&(a=i,r=c)}return a}function Fo(e,t){let a=0,r=!1;for(let i of e)i==='"'?r=!r:i===t&&!r&&(a+=1);return a}function ni(e,t={}){let a=e.charCodeAt(0)===65279?e.slice(1):e,r=t.delimiter??$o(a),i=[],o=[],c="",u=!1,h=0,f=1,E=0,O=!1,_=0,L=a.length,A=()=>{o.length<1e3?o.push(c):O=!0,c=""},P=()=>{A(),E=Math.max(E,o.length),i.push(o),o=[]};for(;_<L;){let R=a[_];if(u){if(R==='"'){if(a[_+1]==='"'){c+='"',_+=2;continue}u=!1,_+=1;continue}let B=a.indexOf('"',_),H=B===-1?L:B,G=a.slice(_,H);f+=Uo(G),c+=G,_=H;continue}R==='"'&&c===""?(u=!0,h=f,_+=1):R===r?(A(),_+=1):R===`
`||R==="\r"?(P(),_+=R==="\r"&&a[_+1]===`
`?2:1,f+=1):(c+=R,_+=1)}return(c!==""||o.length)&&P(),{rows:i,delimiter:r,columns:E,truncatedColumns:O,error:u?{message:"Unclosed quoted field",line:h}:null}}function Uo(e){let t=0;for(let a=e.indexOf(`
`);a!==-1;a=e.indexOf(`
`,a+1))t+=1;return t}/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */var Ho=`/*
 * Charts: a legend of toggle buttons above the plot (drawn by Apache ECharts in the theme
 * colors), and the data table view.
 */
.vt {
  --_chart-1: var(--vt-chart-1, var(--_accent));
  --_chart-2: var(--vt-chart-2, var(--_info));
  --_chart-3: var(--vt-chart-3, var(--_warning));
  --_chart-4: var(--vt-chart-4, var(--_syntax-keyword));
  --_chart-5: var(--vt-chart-5, var(--_danger));
  --_chart-6: var(--vt-chart-6, var(--_syntax-string));
  --_chart-7: var(--vt-chart-7, var(--_syntax-number));
  --_chart-8: var(--vt-chart-8, var(--_fg-muted));
}

.chart-body {
  padding: var(--_space-3) var(--_space-3) var(--_space-2);
  background: var(--_surface);
}

.plot {
  position: relative;
  width: 100%;
  min-height: 120px;
  border-radius: var(--_radius-sm);
}

.plot:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 2px;
}

.plot > .loading {
  height: 100%;
}

/* ---------- Legend ---------- */

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 0 var(--_space-1) var(--_space-3);
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--_border);
  border-radius: var(--_radius-full);
  background: var(--_surface);
  color: var(--_fg);
  font: 500 var(--_font-size-small) / 1 var(--_font-ui);
  cursor: pointer;
  transition:
    opacity var(--_duration-fast) var(--_easing),
    border-color var(--_duration-fast) var(--_easing);
}

.legend-item:hover {
  border-color: var(--_border-strong);
}

.legend-item[aria-pressed='false'] {
  opacity: 0.45;
}

.legend-item[aria-pressed='false'] .swatch {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--_c);
}

.swatch {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: var(--_c);
}

.s-0 {
  --_c: var(--_chart-1);
}
.s-1 {
  --_c: var(--_chart-2);
}
.s-2 {
  --_c: var(--_chart-3);
}
.s-3 {
  --_c: var(--_chart-4);
}
.s-4 {
  --_c: var(--_chart-5);
}
.s-5 {
  --_c: var(--_chart-6);
}
.s-6 {
  --_c: var(--_chart-7);
}
.s-7 {
  --_c: var(--_chart-8);
}

/* ---------- Table view ---------- */

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--_font-size-ui);
  font-variant-numeric: tabular-nums;
}

.data-table th,
.data-table td {
  padding: 7px var(--_space-3);
  border-bottom: 1px solid var(--_border);
  text-align: right;
  white-space: nowrap;
}

.data-table th:first-child {
  text-align: left;
}

.data-table thead th {
  color: var(--_fg-muted);
  font-size: var(--_font-size-small);
  font-weight: 600;
}

.data-table tbody th {
  font-weight: 500;
}

/* ---------- Edit mode ---------- */

.chart-edit > .editor-body {
  max-height: min(36vh, 300px);
  border-bottom: 1px solid var(--_border);
}
`,Ga=null;function qo(){if(Ga)return Ga;let e=de().vendorUrl||tn(),t={ready:!1,echarts:null,promise:Promise.resolve()};return t.promise=import(new URL("echarts.js",e||location.href).href).then(a=>(t.echarts=a.echarts,t.ready=!0,a.echarts),a=>{throw Ga=null,a}),Ga=t,t}var Zt=5e3,ci=12,gt=class extends Error{};function Ir(e){if(typeof e=="number")return Number.isFinite(e)?e:null;if(typeof e!="string")return null;let t=e.trim().replace(/[\s,_](?=\d{3}\b)/g,"").replace(/%$/,"");if(!t||!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(t))return null;let a=Number(t);return Number.isFinite(a)?a:null}function Go(e){return e?.trim()?e.split(/[\s,]+/).map(t=>t.trim()).filter(Boolean):null}function ii(e,t,a){let r=t.length>Zt,i=r?t.slice(0,Zt):t,o=a.x?e.indexOf(a.x):-1;if(a.x&&o<0)throw new gt(`No column named "${a.x}".`);let c=Go(a.y??null),u;if(c)u=c.map(h=>{let f=e.indexOf(h);if(f<0)throw new gt(`No column named "${h}".`);return f});else{let h=e.map((f,E)=>{let O=i.map(_=>_[E]).filter(_=>_!==""&&_!=null);return O.length>0&&O.filter(_=>Ir(_)!==null).length>=O.length*.8});o<0&&(o=h.findIndex(f=>!f)),o<0&&(o=0),u=e.map((f,E)=>E).filter(f=>f!==o&&h[f])}if(o<0&&(o=e.findIndex((h,f)=>!u.includes(f)),o<0&&(o=-1)),!u.length)throw new gt("No numeric column to plot.");return{labels:i.map((h,f)=>String(h[o]??f+1)),series:u.slice(0,ci).map(h=>({name:e[h]||`Series ${h+1}`,values:i.map(f=>Ir(f[h]))})),truncated:r}}function si(e){return Array.isArray(e)?e.slice(0,Zt).map(t=>Ir(t)):[]}function Vo(e,t={}){let a=e.trim();if(!a)return{labels:[],series:[],truncated:!1};if(/^[[{]/.test(a)){let i;try{i=JSON.parse(a)}catch(o){throw new gt(o instanceof Error?o.message:"Invalid JSON.")}if(Array.isArray(i)&&i.every(o=>typeof o!="object"||o===null)){let o=si(i);return{labels:o.map((c,u)=>String(u+1)),series:[{name:"Value",values:o}],truncated:i.length>Zt}}if(Array.isArray(i)){let o=i.filter(u=>u&&typeof u=="object"&&!Array.isArray(u)),c=[...new Set(o.flatMap(u=>Object.keys(u)))];return ii(c,o.map(u=>c.map(h=>u[h])),t)}if(i&&typeof i=="object"){let o=Array.isArray(i.labels)?i.labels.slice(0,Zt).map(String):[],c=Array.isArray(i.datasets)?i.datasets:Array.isArray(i.series)?i.series:null;if(!c)throw new gt('Expected "labels" with "series" or "datasets".');let u=c.slice(0,ci).map((f,E)=>({name:String(f?.name??f?.label??`Series ${E+1}`),values:si(Array.isArray(f)?f:f?.data)})),h=Math.max(o.length,...u.map(f=>f.values.length));for(;o.length<h;)o.push(String(o.length+1));return{labels:o,series:u,truncated:h>Zt}}throw new gt("Unsupported JSON shape.")}let{rows:r}=ni(a);if(r.length<2)throw new gt("Expected a header row and at least one data row.");return ii(r[0].map(i=>i.trim()),r.slice(1),t)}function Wo(e){let t=i=>/[",\n]/.test(i)?`"${i.replace(/"/g,'""')}"`:i,a=["label",...e.series.map(i=>i.name)].map(t).join(","),r=e.labels.map((i,o)=>[t(i),...e.series.map(c=>c.values[o]===null||c.values[o]===void 0?"":String(c.values[o]))].join(","));return[a,...r].join(`
`)}var Ko=["line","area","bar","pie"],Jo=["chart","table"],Dr=8,di=class extends za{static type="chart";static componentAttributes=Object.freeze(["type","stacked","smooth","horizontal","zoom","x","y","height","legend","grid","points","unit","compact","min","max","tabs","view"]);static presets={simple:{grid:!0},full:{header:!0,dot:!0,copy:!0,download:!0,fullscreen:!0,tabs:!0,grid:!0}};static styles=[ua,Ha,Ho];constructor(){super(),this.parsed=null,this.hiddenSeries=new Set,this.viewState=null,this.panelId=ha("panel"),this.plot=null,this.instance=null,this.resize=null,this.active=-1,this.animateIn=!0,this.editor=null,this.previewTimer=void 0}disconnectedCallback(){this.dispose(),clearTimeout(this.previewTimer),this.editor?.destroy(),super.disconnectedCallback()}dispose(){this.resize?.disconnect(),this.resize=null,this.instance?.dispose(),this.instance=null}contentChanged(){this.parsed=null,this.hiddenSeries.clear(),this.animateIn=!0}attributeChangedCallback(e,t,a){(e==="x"||e==="y")&&(this.parsed=null),e==="view"&&(this.viewState=null),super.attributeChangedCallback(e,t,a)}parse(){let e=this.text??"",t=this.getAttribute("x"),a=this.getAttribute("y"),r=`${t}\0${a}\0${e}`;if(this.parsed?.key!==r)try{this.parsed={key:r,data:Vo(e,{x:t,y:a}),error:null}}catch(i){this.parsed={key:r,data:null,error:i instanceof Error?i:new gt(String(i))}}return this.parsed}set data(e){super.data=e}get data(){let e=this.parse().data;return e?{labels:[...e.labels],series:e.series.map(t=>({name:t.name,values:[...t.values]})),truncated:e.truncated}:{labels:[],series:[],truncated:!1}}get chartType(){return da(this.getAttribute("type"),Ko,"line")}get view(){return this.viewState??da(this.getAttribute("view"),Jo,"chart")}format(e){if(e==null||Number.isNaN(e))return"\u2013";let t=this.feature("compact"),a=new Intl.NumberFormat(this.locale,{notation:t?"compact":"standard",maximumFractionDigits:t?1:2}).format(e),r=(this.getAttribute("unit")??"").slice(0,12);return r?`${a}${/^[%‰]$/.test(r)?"":"\u202F"}${r}`:a}renderContent(e){let t=this.t,{data:a,error:r}=this.parse(),i=y("div",{class:"panel",attrs:{id:this.panelId}}),o=[];this.dispose(),this.plot=null;let c;if(r?c=y("div",{class:"body chart-body",part:"body"},Kt(t("chartError",{message:r.message}))):!a||!a.labels.length?c=y("div",{class:"body chart-body",part:"body"},y("div",{class:"empty",part:"empty",text:t("empty")})):this.view==="table"&&!this.editing?c=y("div",{class:"body chart-body",part:"body"},this.table(a)):c=y("div",{class:"body chart-body",part:"body"},...this.chart(a)),this.editing){let E=this.createEditor();i.classList.add("chart-edit"),i.append(y("div",{class:"body editor-body",part:"body source"},E.element),c),o=this.historyButtons(E)}else i.append(c);a?.truncated&&i.prepend(Kt(t("chartTruncated")));let u=this.feature("tabs")&&!this.editing&&a&&!r?kn({tabs:[{id:"chart",label:t("chartView"),icon:"chart"},{id:"table",label:t("table"),icon:"table"}],selected:this.view,label:t("tabs"),panelId:this.panelId,onSelect:E=>{this.viewState=E,this.animateIn=E==="chart",this.render(),xe(this,ge.TAB_CHANGE,{tab:E})}}):null;u&&i.setAttribute("role","tabpanel");let h=()=>a?Wo(a):this.text??"",f=[...o,this.editToggleButton(),this.fullscreenButton(),this.feature("download")?this.downloadButton(h,this.downloadName("chart.csv"),"text/csv"):null,this.feature("copy")?this.copyButton(h,t("copyData")):null];e.append(...this.chrome({badge:u?"":t("chartView"),tabs:u,actions:f}),i),this.editor?.align(),this.plot&&this.draw()}chart(e){let t=this.t,a=mn(this.getAttribute("height"),{min:120,max:800,fallback:300}),r=this.chartType!=="pie"&&oi(this,"legend",e.series.length>1),i=[];if(r){let o=y("div",{class:"legend",part:"legend",attrs:{role:"group","aria-label":t("legend")}});e.series.forEach((c,u)=>{o.append(y("button",{class:`legend-item s-${u%Dr}`,part:"legend-item",attrs:{type:"button","aria-pressed":String(!this.hiddenSeries.has(u)),"data-focus-key":`series-${u}`,title:t("seriesToggle",{name:c.name})},on:{click:()=>this.toggleSeries(u)}},y("span",{class:"swatch",attrs:{"aria-hidden":"true"}}),c.name))}),i.push(o)}return this.plot=y("div",{class:"plot",part:"plot",attrs:{tabindex:"0",role:"img","aria-roledescription":t("chartView"),"aria-label":this.summary(e)},on:{keydown:o=>this.onKeyDown(o),blur:()=>this.hideTip()}}),this.plot.style.height=`${a}px`,i.push(this.plot),i}toggleSeries(e){let t=this.parse().data;t&&(this.hiddenSeries.has(e)?this.hiddenSeries.delete(e):this.hiddenSeries.size<t.series.length-1&&this.hiddenSeries.add(e),this.root.querySelector(`[data-focus-key="series-${e}"]`)?.setAttribute("aria-pressed",String(!this.hiddenSeries.has(e))),this.instance&&this.instance.setOption(this.option(t),{notMerge:!0}))}summary(e){let t=this.t,a=e.series.map(r=>{let i=r.values.filter(o=>o!==null);return t("chartRange",{name:r.name,min:this.format(i.length?Math.min(...i):null),max:this.format(i.length?Math.max(...i):null)})});return`${this.heading?`${this.heading}. `:""}${t("chartSummary",{type:t(`chart_${this.chartType}`),series:oa(e.series.length,this.locale),points:oa(e.labels.length,this.locale)})} ${a.join("; ")}.`}draw(){let e=this.plot;if(!e)return;let t=qo();if(!t.ready){e.replaceChildren(xr(this.t)),t.promise.then(()=>{this.plot===e&&this.draw()},i=>{this.plot===e&&e.replaceChildren(Kt(this.t("chartLoadFailed",{message:String(i?.message??i)})))});return}let a=this.parse().data;if(!a)return;e.replaceChildren();let r=t.echarts;this.instance=r.init(e,null,{renderer:"canvas",locale:this.locale.startsWith("fr")?"FR":"EN"}),this.instance.setOption(this.option(a)),this.animateIn=!1,this.instance.on("click",i=>{this.active=i.dataIndex??-1,this.select()}),this.resize=new ResizeObserver(()=>this.instance?.resize()),this.resize.observe(e)}palette(){let e=y("span",{attrs:{"aria-hidden":"true"}});e.style.display="none",this.frame.append(e);let t=r=>(e.style.color=`var(${r})`,getComputedStyle(e).color),a={series:Array.from({length:Dr},(r,i)=>t(`--_chart-${i+1}`)),fg:t("--_fg"),muted:t("--_fg-muted"),border:t("--_border"),surface:t("--_surface-raised"),font:getComputedStyle(this.frame).fontFamily,mono:getComputedStyle(e).getPropertyValue("--_font-mono")||"monospace"};return e.remove(),a}option(e){let t=this.chartType,a=this.palette(),r=matchMedia("(prefers-reduced-motion: reduce)").matches,i=e.series.map((A,P)=>!this.hiddenSeries.has(P)),o=e.series.map((A,P)=>({series:A,index:P})).filter(({index:A})=>i[A]),c={renderMode:"richText",confine:!0,backgroundColor:a.surface,borderColor:a.border,borderWidth:1,padding:[8,10],textStyle:{color:a.fg,fontFamily:a.font,fontSize:12},valueFormatter:A=>this.format(A)},u={animation:!r,animationDuration:this.animateIn?900:400,animationEasing:"cubicOut",animationDurationUpdate:450,textStyle:{fontFamily:a.font,color:a.muted},aria:{enabled:!0,label:{description:this.summary(e)}}};if(t==="pie"){let A=o[0]?.series??e.series[0];return{...u,color:a.series,tooltip:{...c,trigger:"item"},series:[{name:A.name,type:"pie",radius:["46%","74%"],center:["50%","52%"],avoidLabelOverlap:!0,itemStyle:{borderColor:a.surface,borderWidth:2,borderRadius:4},label:{color:a.fg,formatter:"{b}"},labelLine:{lineStyle:{color:a.border}},emphasis:{scaleSize:6},data:e.labels.map((P,R)=>({name:P,value:A.values[R]??0}))}]}}let h=t==="bar"&&this.feature("horizontal"),f=this.feature("stacked")&&t!=="line",E=oi(this,"points",e.labels.length<=60),O=this.feature("zoom"),_={type:"category",data:e.labels,boundaryGap:t==="bar",axisLine:{lineStyle:{color:a.border}},axisTick:{show:!1},axisLabel:{color:a.muted,hideOverlap:!0}},L={type:"value",min:li(this,"min")??void 0,max:li(this,"max")??void 0,scale:t==="line",splitLine:{show:this.feature("grid"),lineStyle:{color:a.border,type:"dashed"}},axisLabel:{color:a.muted,formatter:A=>this.format(A)}};return{...u,color:o.map(({index:A})=>a.series[A%Dr]),grid:{left:12,right:20,top:20,bottom:O?52:12,containLabel:!0},tooltip:{...c,trigger:"axis",axisPointer:{type:t==="bar"?"shadow":"line",lineStyle:{color:a.muted,type:"dashed"},shadowStyle:{color:"rgba(127, 127, 127, 0.08)"}}},xAxis:h?L:_,yAxis:h?{..._,inverse:!0}:L,dataZoom:O?[{type:"inside",[h?"yAxisIndex":"xAxisIndex"]:0},{type:"slider",height:18,bottom:10,borderColor:a.border,fillerColor:"rgba(20, 184, 166, 0.12)",handleStyle:{color:a.series[0]},textStyle:{color:a.muted},dataBackground:{lineStyle:{color:a.border},areaStyle:{color:a.border}}}]:[],series:o.map(({series:A})=>({name:A.name,type:t==="bar"?"bar":"line",data:A.values.map(P=>P===null?"-":P),stack:f?"total":void 0,smooth:t!=="bar"&&this.feature("smooth")?.35:!1,showSymbol:E,symbolSize:6,connectNulls:!1,lineStyle:{width:2.2},areaStyle:t==="area"?{opacity:f?.55:.16}:void 0,barMaxWidth:38,itemStyle:t==="bar"?{borderRadius:h?[0,4,4,0]:[4,4,0,0]}:void 0,emphasis:{focus:"series"},universalTransition:!0}))}}onKeyDown(e){let t=this.parse().data,a=t?.labels.length??0;if(!t||!a||!this.instance)return;let r=this.active,i=null;if(e.key==="ArrowRight"||e.key==="ArrowDown")i=Math.min(a-1,r+1);else if(e.key==="ArrowLeft"||e.key==="ArrowUp")i=Math.max(0,r-1);else if(e.key==="Home")i=0;else if(e.key==="End")i=a-1;else if(e.key==="Escape"){this.hideTip();return}else if((e.key==="Enter"||e.key===" ")&&r>=0){e.preventDefault(),this.select();return}i!==null&&(e.preventDefault(),this.active=i,this.instance.dispatchAction({type:"showTip",seriesIndex:0,dataIndex:i}),this.announce(`${t.labels[i]}: ${t.series.filter((o,c)=>!this.hiddenSeries.has(c)).map(o=>`${o.name} ${this.format(o.values[i]??null)}`).join(", ")}`))}hideTip(){this.active=-1,this.instance?.dispatchAction({type:"hideTip"})}select(){let e=this.parse().data;!e||this.active<0||xe(this,ge.SELECT,{index:this.active,label:e.labels[this.active],values:Object.fromEntries(e.series.map(t=>[t.name,t.values[this.active]??null]))})}table(e){return y("table",{class:"data-table",part:"table",attrs:{"aria-label":this.heading||this.t("chartView")}},y("thead",{},y("tr",{},y("th",{attrs:{scope:"col"},text:this.getAttribute("x")||""}),...e.series.map(t=>y("th",{attrs:{scope:"col"},text:t.name})))),y("tbody",{},...e.labels.map((t,a)=>y("tr",{},y("th",{attrs:{scope:"row"},text:t}),...e.series.map(r=>y("td",{text:this.format(r.values[a]??null)}))))))}createEditor(){return this.editor?.destroy(),this.editor=new Ua({text:this.text??"",language:/^\s*[[{]/.test(this.text??"")?"json":"plaintext",lineNumbers:!1,wrap:!1,highlightLimit:de().highlightLimit,label:this.heading||this.t("editor"),placeholder:this.getAttribute("placeholder")??void 0,onInput:e=>this.edited(e),onChange:e=>xe(this,ge.CHANGE,{value:e}),history:this.editHistory??void 0}),this.editor}contentEdited(){clearTimeout(this.previewTimer),this.previewTimer=setTimeout(()=>{this.parsed=null;let e=this.parse().data;e&&this.instance?this.instance.setOption(this.option(e),{notMerge:!0}):this.render()},250)}};function oi(e,t,a){return e.getAttribute(t)===null?a:e.feature(t)}function li(e,t){let a=e.getAttribute(t);if(a===null||a.trim()==="")return null;let r=Number(a);return Number.isFinite(r)?r:null}/*! Vitrine v0.14.0 | MIT License | https://github.com/ecrou-exact/vitrine
 * Includes: highlight.js 11.12.0 (BSD-3-Clause), marked 18.1.3 (MIT), DOMPurify 3.4.17 (Apache-2.0 OR MPL-2.0), Lucide 1.52.0 (ISC; icons derived from Feather: MIT).
 * Full license texts: THIRD_PARTY_NOTICES.md */Ia(new URL("../",import.meta.url));customElements.get("vt-chart")||customElements.define("vt-chart",di);export{fr as configure};
