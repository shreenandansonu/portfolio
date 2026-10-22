/* =====================================================
   PROJECT REPORTS — content only, no logic.
   The renderer lives in report.html; this file is just data.

   ------------------------------------------------------------------
   HOW TO ADD A NEW REPORT
   ------------------------------------------------------------------
   1. Copy the `footz: { ... }` object below.
   2. Give it a unique key (that key is the URL: report.html?id=yourkey).
   3. Fill in the sections. Anything you have not written yet should stay
      as a `todo` block so it renders as a visible placeholder.
   4. Add a "Report ->" link to the matching .project-card in index.html:
          <a class="btn btn-sm" href="report.html?id=yourkey">
              Report &rarr;
          </a>

   ------------------------------------------------------------------
   SCHEMA
   ------------------------------------------------------------------
   title      : string   report heading
   subtitle   : string   one line under the heading
   category   : string   Embedded | Software | Design
   period     : string   "Jan 2026 - May 2026"
   thumbnail  : string   path under images/
   status     : string   optional, e.g. "Ongoing"
   links      : { live | repo | video | pdf : "https://..." }
   meta       : [{ icon, label, value }]   small cards under the hero
   tags       : ["ESP32", "AD5934", ...]   chips
   abstract   : string   the summary paragraph
   sections   : [{
                  id     : 'problem',        // anchor, no spaces
                  h      : 'Problem',       // heading
                  icon   : 'fas fa-circle',  // optional
                  blocks : [ ... ]          // see below
                }]

   BLOCK TYPES
   ------------------------------------------------------------------
   { type: 'p',       text }                     paragraph (inline HTML ok:
                                                  <strong> <em> <a> <code>)
   { type: 'ul',      items: [] }                bulleted list
   { type: 'ol',      items: [] }                numbered list
   { type: 'figure',  src, caption, alt }        image; omit src for a slot
   { type: 'table',   head: [], rows: [[], []] } bordered table
   { type: 'callout', tone: 'note'|'ok'|'warn', title, text }
   { type: 'todo',    text }                     visible "fill me in" marker
   { type: 'code',    lang, text }               monospace block
   ===================================================== */

const REPORTS = {

    /* ---------------------------------------------------------------
       EXAMPLE REPORT — fully wired up so you can see the template work.
       Sections marked with a `todo` block need your real numbers,
       component lists and results before you publish this one.
       --------------------------------------------------------------- */
    footz: {
        title: 'FOOTZ',
        subtitle: 'Smart Bioimpedance Analyzer',
        category: 'Embedded',
        period: 'Jan 2026 &ndash; May 2026',
        thumbnail: 'images/thubnail 14.jpg',

        links: {
            live: 'https://footz-iitm.netlify.app/',
            video: 'https://youtu.be/HOZUiPOotXk',
        },

        meta: [
            { icon: 'fas fa-user-gear', label: 'Role', value: 'Design, Hardware &amp; Software' },
            { icon: 'fas fa-calendar', label: 'Duration', value: '5 months' },
            { icon: 'fas fa-tag', label: 'Domain', value: 'Embedded &amp; Signal Processing' },
            { icon: 'fas fa-graduation-cap', label: 'Context', value: 'M.Tech, IIT Madras' },
        ],

        tags: ['ESP32', 'AD5934', 'Bioimpedance', 'Python', 'PCB Design', 'Signal Processing'],

        abstract:
            'FOOTZ is a low-cost bioimpedance analyzer built around the ESP32 and the ' +
            'AD5934 impedance measurement IC. It performs multi-point impedance ' +
            'measurement with automatic calibration, and pairs the hardware with a ' +
            'Python-based interface for real-time control, visualization and analysis.',

        sections: [

            /* ---------- 01 ---------- */
            {
                id: 'problem',
                h: 'Problem &amp; Motivation',
                icon: 'fas fa-triangle-exclamation',
                blocks: [
                    {
                        type: 'p',
                        text:
                            'Bioimpedance analysis is a useful, non-invasive way to infer ' +
                            'composition and health markers from the way tissue resists ' +
                            'current. Commercial analyzers that do this well are expensive, ' +
                            'which puts them out of reach for most teaching labs and for ' +
                            'anyone who just wants to experiment.'
                    },
                    {
                        type: 'p',
                        text:
                            'The motivation for FOOTZ was to close that gap: build an analyzer ' +
                            'that is cheap enough to own, accurate enough to trust, and open ' +
                            'enough to modify.'
                    },
                    { type: 'todo', text: 'Add the specific gap you were trying to close &mdash; the price of the commercial alternative, or the capability that was missing.' },
                ]
            },

            /* ---------- 02 ---------- */
            {
                id: 'objectives',
                h: 'Objectives',
                icon: 'fas fa-bullseye',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'Measure body impedance across multiple points rather than a single fixed frequency.',
                            'Automate calibration so the device is usable without manual trimming.',
                            'Drive the hardware from a desktop tool over serial, with live signal visualization.',
                            'Keep the bill of materials low enough for a teaching lab.',
                            'Log and export measurements for later analysis.',
                        ]
                    },
                    { type: 'todo', text: 'Trim this list to the 4&ndash;6 objectives you actually committed to at the start. It reads much better when it is short and specific.' },
                ]
            },

            /* ---------- 03 ---------- */
            {
                id: 'system',
                h: 'System Overview',
                icon: 'fas fa-diagram-project',
                blocks: [
                    {
                        type: 'p',
                        text:
                            'The device is built in three blocks: an analogue front end that ' +
                            'drives the tissue with a known excitation, a measurement core that ' +
                            'solves for magnitude and phase, and a host interface that turns raw ' +
                            'readings into something readable.'
                    },
                    {
                        type: 'figure',
                        caption: 'Fig. 1 &mdash; System level block diagram.',
                        alt: 'Block diagram of the FOOTZ bioimpedance analyzer'
                    },
                    { type: 'todo', text: 'Drop your block diagram in as images/footz-block-diagram.png &mdash; the figure slot will pick it up automatically.' },
                ]
            },

            /* ---------- 04 ---------- */
            {
                id: 'approach',
                h: 'Technical Approach',
                icon: 'fas fa-screwdriver-wrench',
                blocks: [
                    {
                        type: 'p',
                        text:
                            'The AD5934 handles the excitation and the quadrature ' +
                            'demodulation, and reports the real and imaginary parts of the ' +
                            'impedance. The ESP32 drives the start-up calibration sequence, ' +
                            'then streams readings out over serial.'
                    },
                    { type: 'h4', text: 'Measurement sequence' },
                    {
                        type: 'ol',
                        items: [
                            'Apply the excitation and let the output settle.',
                            'Run the calibration pass to determine the system impedance.',
                            'Re-run the calibration at every new measurement point.',
                            'Compute magnitude and phase from the returned real/imaginary pair.',
                            'Stream the result to the host and plot it.',
                        ]
                    },
                    { type: 'todo', text: 'Describe the measurement maths that matters here &mdash; the calibration equations, the frequency range you swept, and how you compensated for lead and electrode impedance.' },
                ]
            },

            /* ---------- 05 ---------- */
            {
                id: 'hardware',
                h: 'Hardware &amp; Components',
                icon: 'fas fa-microchip',
                blocks: [
                    {
                        type: 'table',
                        head: ['Component', 'Role', 'Qty'],
                        rows: [
                            ['ESP32', 'Host MCU &mdash; sequencing, calibration, serial streaming', '1'],
                            ['AD5934', 'Impedance measurement IC', '1'],
                        ]
                    },
                    { type: 'todo', text: 'Complete the table: op-amp / AFE parts, excitation and reference resistors, electrode leads and connectors, power supply and regulation, PCB and connectors.' },
                    { type: 'todo', text: 'Add a photo of the assembled board as a figure.' },
                ]
            },

            /* ---------- 06 ---------- */
            {
                id: 'software',
                h: 'Software &amp; Tools',
                icon: 'fas fa-code',
                blocks: [
                    {
                        type: 'p',
                        text:
                            'The host tool is written in Python and talks to the device over ' +
                            'serial. It handles the connection, drives the measurement ' +
                            'sequence, visualizes the readings in real time, and lets results ' +
                            'be saved for analysis.'
                    },
                    {
                        type: 'ul',
                        items: [
                            'Real-time control of the device from the host.',
                            'Live visualization of the measured response.',
                            'Recording and export of measurement runs.',
                        ]
                    },
                    { type: 'todo', text: 'Name the libraries you used (e.g. pyserial, matplotlib, numpy) and the PCB tool (KiCad).' },
                ]
            },

            /* ---------- 07 ---------- */
            {
                id: 'results',
                h: 'Results &amp; Validation',
                icon: 'fas fa-chart-line',
                blocks: [
                    {
                        type: 'p',
                        text:
                            'Results go here: what the device measured, how it lines up against ' +
                            'the reference, and where it drifted.'
                    },
                    { type: 'figure', caption: 'Fig. 2 &mdash; Measured impedance response.', alt: 'Impedance response plot' },
                    { type: 'todo', text: 'Replace this with your real results &mdash; measurement vs. reference, error figures, repeatability, and the conditions they were taken under.' },
                    {
                        type: 'callout',
                        tone: 'warn',
                        title: 'Be specific about conditions',
                        text: 'Accuracy numbers without the test setup, load, frequency and calibration state are not reproducible. State them alongside the result.'
                    },
                ]
            },

            /* ---------- 08 ---------- */
            {
                id: 'challenges',
                h: 'Challenges &amp; Resolutions',
                icon: 'fas fa-screwdriver',
                blocks: [
                    { type: 'todo', text: 'Two or three real problems you hit, each with how you resolved it. This is usually the most-read section of the report.' },
                ]
            },

            /* ---------- 09 ---------- */
            {
                id: 'learnings',
                h: 'Key Learnings',
                icon: 'fas fa-lightbulb',
                blocks: [
                    { type: 'todo', text: 'What you learned about analog front-end design, PCB layout, impedance measurement, or working with datasheets.' },
                ]
            },

            /* ---------- 10 ---------- */
            {
                id: 'conclusion',
                h: 'Conclusion &amp; Future Scope',
                icon: 'fas fa-flag-checkered',
                blocks: [
                    { type: 'todo', text: 'One paragraph on what the project achieved, then where you would take it next.' },
                ]
            },

            /* ---------- 11 ---------- */
            {
                id: 'references',
                h: 'References &amp; Links',
                icon: 'fas fa-link',
                blocks: [
                    { type: 'todo', text: 'List the datasheets, app notes and papers you actually used, with links.' },
                ]
            },
        ],
    },

};
