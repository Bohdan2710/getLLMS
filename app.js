const template = `Project: {{PROJECT}}
Website: https://{{DOMAIN}}
Topic: {{TOPIC}}
Audience: {{AUDIENCE}}
Geo: {{GEO}}
Language: {{LANGUAGE}}
Contact: support@{{DOMAIN}}

Brand Summary:
{{BRAND_SUMMARY}}

Primary Keywords:
{{KEYWORDS}}

Site Structure & Core Content Intent:

{{CONTENT}}`;

const inputs = {
    project: document.getElementById('project'),
    domain: document.getElementById('domain'),
    geo: document.getElementById('geo'),
    language: document.getElementById('language'),
    topicSelect: document.getElementById('topicSelect'),
    topicCustom: document.getElementById('topicCustom'),
    audienceSelect: document.getElementById('audienceSelect'),
    audienceCustom: document.getElementById('audienceCustom'),
    brandSummary: document.getElementById('brandSummary'),
    keywords: document.getElementById('keywords'),
    content: document.getElementById('content')
};
const previewEl = document.getElementById('preview');
const clearBtn = document.getElementById('clearBtn');
const downloadBtn = document.getElementById('downloadBtn');

function toggleCustomFields() {
    if (inputs.topicSelect.value === 'custom') {
        inputs.topicCustom.classList.remove('hidden');
    } else {
        inputs.topicCustom.classList.add('hidden');
    }

    if (inputs.audienceSelect.value === 'custom') {
        inputs.audienceCustom.classList.remove('hidden');
    } else {
        inputs.audienceCustom.classList.add('hidden');
    }
}

function getGeneratedText() {
    let text = template;
    
    const project = inputs.project.value || '{Project}';
    const domain = inputs.domain.value || '{Domain}';
    const geo = inputs.geo.value || '{Geo}';
    const language = inputs.language.value || '{Language}';
    const brandSummary = inputs.brandSummary.value || '{Описание бренда пусто}';
    const keywords = inputs.keywords.value || '{Список ключей пуст}';
    const content = inputs.content.value || '{Контент пуст}';
    
    const topic = inputs.topicSelect.value === 'custom' ? inputs.topicCustom.value : inputs.topicSelect.value;
    const audience = inputs.audienceSelect.value === 'custom' ? inputs.audienceCustom.value : inputs.audienceSelect.value;

    text = text.replace(/{{BRAND_SUMMARY}}/g, brandSummary);
    text = text.replace(/{{KEYWORDS}}/g, keywords);
    text = text.replace(/{{CONTENT}}/g, content);

    text = text.replace(/{{PROJECT}}/g, project);
    text = text.replace(/{{DOMAIN}}/g, domain);
    text = text.replace(/{{GEO}}/g, geo); 
    text = text.replace(/{{LANGUAGE}}/g, language);
    text = text.replace(/{{TOPIC}}/g, topic || '{Topic}');
    text = text.replace(/{{AUDIENCE}}/g, audience || '{Audience}');

    return text;
}

function updateAndSave() {
    const text = getGeneratedText();
    previewEl.textContent = text;

    const dataToSave = {
        project: inputs.project.value,
        domain: inputs.domain.value,
        geo: inputs.geo.value,
        language: inputs.language.value,
        topicSelect: inputs.topicSelect.value,
        topicCustom: inputs.topicCustom.value,
        audienceSelect: inputs.audienceSelect.value,
        audienceCustom: inputs.audienceCustom.value,
        brandSummary: inputs.brandSummary.value,
        keywords: inputs.keywords.value,
        content: inputs.content.value
    };
    localStorage.setItem('lmsGeneratorDataFull', JSON.stringify(dataToSave));
}

function init() {
    const savedData = localStorage.getItem('lmsGeneratorDataFull');
    if (savedData) {
        const parsed = JSON.parse(savedData);
        inputs.project.value = parsed.project || '';
        inputs.domain.value = parsed.domain || '';
        inputs.geo.value = parsed.geo || '';
        inputs.language.value = parsed.language || '';
        inputs.topicSelect.value = parsed.topicSelect || 'AI-Driven Cryptocurrency Trading & Multi-Asset Investment';
        inputs.topicCustom.value = parsed.topicCustom || '';
        inputs.audienceSelect.value = parsed.audienceSelect || 'Traders, Investors (Retail & Institutional)';
        inputs.audienceCustom.value = parsed.audienceCustom || '';
        inputs.brandSummary.value = parsed.brandSummary || '';
        inputs.keywords.value = parsed.keywords || '';
        inputs.content.value = parsed.content || '';
    }
    toggleCustomFields();
    updateAndSave();
}

Object.values(inputs).forEach(input => {
    input.addEventListener('input', updateAndSave);
    input.addEventListener('change', () => {
        toggleCustomFields();
        updateAndSave();
    });
});

clearBtn.addEventListener('click', () => {
    Object.values(inputs).forEach(input => {
        if (input.tagName === 'SELECT') {
            input.selectedIndex = 0;
        } else {
            input.value = '';
        }
    });
    localStorage.removeItem('lmsGeneratorDataFull');
    toggleCustomFields();
    updateAndSave();
});

downloadBtn.addEventListener('click', () => {
    const text = getGeneratedText();
    const projectName = inputs.project.value.trim() || 'lms_project';
    const fileName = projectName.replace(/\s+/g, '_').toLowerCase() + '_lms.txt';

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
});

init();