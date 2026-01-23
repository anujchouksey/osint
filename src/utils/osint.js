export const CORS_PROXY = 'https://api.allorigins.win/get?url=';

/**
 * Checks a single site for a username.
 * validation logic based on WhatsMyName.
 */
export const checkUsername = async (site, username) => {
    const targetUrl = site.uri_check.replace('{account}', username);
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

        const res = await fetch(CORS_PROXY + encodeURIComponent(targetUrl), {
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        const data = await res.json();
        const status = data.status.http_code;
        const content = data.contents;

        let isFound = false;

        if (site.e_code !== 0) {
            if (status === 200) isFound = true;
            else if (status === site.e_code) isFound = false;
            else isFound = false;
        } else if (site.m_string) {
            isFound = content.includes(site.m_string);
        } else if (site.e_string) {
            isFound = !content.includes(site.e_string);
        } else {
            isFound = (status === 200);
        }

        return {
            username,
            name: site.name,
            url: targetUrl,
            status: isFound ? 'found' : 'not_found',
            category: getCategoryForSite(site.name),
            httpStatus: status
        };

    } catch (e) {
        return {
            username,
            name: site.name,
            url: targetUrl,
            status: 'error',
            category: getCategoryForSite(site.name),
            error: e.message
        };
    }
};

export const getCategoryForSite = (siteName) => {
    const lower = siteName.toLowerCase();
    if (['facebook', 'twitter', 'instagram', 'tiktok', 'snapchat'].some(s => lower.includes(s))) return 'social';
    if (['github', 'gitlab', 'stack'].some(s => lower.includes(s))) return 'tech';
    if (['steam', 'twitch', 'game'].some(s => lower.includes(s))) return 'gaming';
    if (['tinder', 'bumble', 'date'].some(s => lower.includes(s))) return 'dating';
    if (['pay', 'venmo', 'cash'].some(s => lower.includes(s))) return 'finance';
    return 'general';
};

/**
 * Fetches subdomains from crt.sh
 */
export const fetchSubdomains = async (domain) => {
    try {
        const res = await fetch(`https://crt.sh/?q=%.${domain}&output=json`);
        if (!res.ok) throw new Error('crt.sh fetch failed');
        const data = await res.json();
        // unique subdomains
        const subdomains = [...new Set(data.map(item => item.name_value).flatMap(d => d.split('\n')))];
        return subdomains.map(d => d.replace(/^\*./, ''));
    } catch (e) {
        console.error("Subdomain fetch failed", e);
        return [];
    }
};

/**
 * Crawls a page via CORS proxy and extracts emails and files.
 */
export const crawlPage = async (url) => {
    try {
        const res = await fetch(CORS_PROXY + encodeURIComponent(url));
        const data = await res.json();
        const html = data.contents;

        const emailRegex = /[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+/g;
        const emails = [...new Set(html.match(emailRegex) || [])];

        // Match links ending in interesting extensions
        const fileRegex = /href=["'](.*?\.(pdf|docx?|xlsx?|pptx?|txt|conf|xml|json))["']/gi;
        const files = [];
        let match;
        while ((match = fileRegex.exec(html)) !== null) {
            files.push(match[1]);
        }

        return { emails, files: [...new Set(files)] };
    } catch (e) {
        console.error("Crawl failed", e);
        return { emails: [], files: [] };
    }
};
