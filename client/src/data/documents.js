// Put the PDFs in client/public/documents/. The site checks whether each file
// exists and shows "Document not uploaded yet" if it does not.
export const documents = [{
        id: 'cv',
        label: 'Download CV',
        hint: 'Curriculum vitae',
        path: '/documents/CV.pdf',
        downloadName: 'Sarwar-Hossen-CV.pdf',
    },
    {
        id: 'resume',
        label: 'Download Resume',
        hint: 'Resume',
        path: '/documents/resume.pdf',
        downloadName: 'Sarwar-Hossen-Resume.pdf',
    },
];