/** Publication-time affiliations; numbers are one-based, matching the cited source. */
export interface PublicationAuthor {
  name: string;
  affiliations: number[];
  equal?: boolean;
  corresponding?: boolean;
}

export interface PublicationAuthors {
  authors: PublicationAuthor[];
  affiliations: string[];
}

/**
 * Transcribed from the original first pages or the journal's author-information record.
 * Do not replace these historical affiliations with authors' current employers.
 * The priors, DAWN, and sparsity PDFs print "Nanyang Technical University";
 * that institutional-name typo is normalized to "Nanyang Technological University".
 * Membership and contribution/correspondence assignments follow the source.
 */
export const publicationAuthors: Record<string, PublicationAuthors> = {
  // Source: arXiv:2606.25527v1, p. 1 (local priors.pdf).
  // https://arxiv.org/abs/2606.25527
  // No equal-contribution or corresponding-author designation is printed on this title page.
  'neurips-2026-offline-priors': {
    authors: [
      { name: 'Guozheng Ma', affiliations: [1] },
      { name: 'Lu Li', affiliations: [2] },
      { name: 'Zilin Wang', affiliations: [3] },
      { name: 'Pierre-Luc Bacon', affiliations: [2] },
      { name: 'Dacheng Tao', affiliations: [1] },
    ],
    affiliations: [
      'Nanyang Technological University',
      'Mila - Quebec AI Institute & Université de Montréal',
      'University of Oxford',
    ],
  },
  // Source: formal ICML 2026 paper, p. 1 (local residual-published.pdf).
  // https://proceedings.mlr.press/v306/ma26s.html
  // The correspondence footnote names Dacheng Tao; no equal-contribution designation.
  'icml-2026-residual': {
    authors: [
      { name: 'Guozheng Ma', affiliations: [1] },
      { name: 'Lu Li', affiliations: [2, 3] },
      { name: 'Haoyu Wang', affiliations: [1] },
      { name: 'Zixuan Liu', affiliations: [4] },
      { name: 'Pierre-Luc Bacon', affiliations: [2, 3] },
      { name: 'Dacheng Tao', affiliations: [1], corresponding: true },
    ],
    affiliations: [
      'Nanyang Technological University',
      'Mila - Quebec AI Institute',
      'Université de Montréal',
      'National University of Singapore',
    ],
  },
  // Source: formal ICML 2025 paper, p. 1 (local icml2025-sparsity.pdf).
  // https://proceedings.mlr.press/v267/ma25l.html
  'icml-2025-sparsity': {
    authors: [
      { name: 'Guozheng Ma', affiliations: [1], equal: true },
      { name: 'Lu Li', affiliations: [2, 3], equal: true },
      { name: 'Zilin Wang', affiliations: [4] },
      { name: 'Li Shen', affiliations: [1], corresponding: true },
      { name: 'Pierre-Luc Bacon', affiliations: [2, 3] },
      { name: 'Dacheng Tao', affiliations: [1], corresponding: true },
    ],
    affiliations: [
      'Nanyang Technological University',
      'Mila - Quebec AI Institute',
      'Université de Montréal',
      'University of Oxford',
    ],
  },
  // Source: IJCV 2025 version of record, "Authors and Affiliations" / "Corresponding authors".
  // https://link.springer.com/article/10.1007/s11263-025-02472-w
  // This supersedes the four-institution grouping in local ijcv-survey.pdf (arXiv v4, 2024).
  // The publisher prints "Beijing, China" for the Shenzhen International Graduate School;
  // the full affiliation below preserves that source text rather than inferring an address.
  'ijcv-2025-augmentation-survey': {
    authors: [
      { name: 'Guozheng Ma', affiliations: [1] },
      { name: 'Zhen Wang', affiliations: [2] },
      { name: 'Zhecheng Yuan', affiliations: [3] },
      { name: 'Xueqian Wang', affiliations: [4] },
      { name: 'Bo Yuan', affiliations: [5], corresponding: true },
      { name: 'Dacheng Tao', affiliations: [1], corresponding: true },
    ],
    affiliations: [
      'College of Computing and Data Science, Nanyang Technological University, Singapore, Singapore',
      'School of Computer Science, Faculty of Engineering, The University of Sydney, Sydney, Australia',
      'Institute for Interdisciplinary Information Sciences, Tsinghua University, Beijing, China',
      'Shenzhen International Graduate School, Tsinghua University, Beijing, China',
      'School of Electrical Engineering and Computer Science, The University of Queensland, Queensland, Australia',
    ],
  },
  // Source: formal ICLR 2024 paper, p. 1; * equal contribution, dagger corresponding authors.
  // https://proceedings.iclr.cc/paper_files/paper/2024/file/5647763d4245b23e6a1cb0a8947b38c9-Paper-Conference.pdf
  'iclr-2024-plasticity': {
    authors: [
      { name: 'Guozheng Ma', affiliations: [1], equal: true },
      { name: 'Lu Li', affiliations: [1], equal: true },
      { name: 'Sen Zhang', affiliations: [2] },
      { name: 'Zixuan Liu', affiliations: [1] },
      { name: 'Zhen Wang', affiliations: [2] },
      { name: 'Yixin Chen', affiliations: [3] },
      { name: 'Li Shen', affiliations: [4], corresponding: true },
      { name: 'Xueqian Wang', affiliations: [1], corresponding: true },
      { name: 'Dacheng Tao', affiliations: [5] },
    ],
    affiliations: [
      'Tsinghua University',
      'The University of Sydney',
      'Washington University in St. Louis',
      'JD Explore Academy',
      'Nanyang Technological University, Singapore',
    ],
  },
  // Source: formal NeurIPS 2023 paper, p. 1 (local neurips2023.pdf).
  // https://proceedings.neurips.cc/paper_files/paper/2023/file/bc26087d3f82e62044fc77752e86737e-Paper-Conference.pdf
  // Its asterisk denotes correspondence, not equal contribution.
  'neurips-2023-augmentation': {
    authors: [
      { name: 'Guozheng Ma', affiliations: [1] },
      { name: 'Linrui Zhang', affiliations: [1] },
      { name: 'Haoyu Wang', affiliations: [1] },
      { name: 'Lu Li', affiliations: [1] },
      { name: 'Zilin Wang', affiliations: [1] },
      { name: 'Zhen Wang', affiliations: [2] },
      { name: 'Li Shen', affiliations: [3], corresponding: true },
      { name: 'Xueqian Wang', affiliations: [1], corresponding: true },
      { name: 'Dacheng Tao', affiliations: [2] },
    ],
    affiliations: [
      'Tsinghua University',
      'The University of Sydney',
      'JD Explore Academy',
    ],
  },
};
