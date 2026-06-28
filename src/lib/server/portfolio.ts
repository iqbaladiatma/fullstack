import { query } from './db';

export const portfolioService = {
    async getAllSettings() {
        const settings = await query('SELECT * FROM portfolio_settings WHERE is_active = 1') as any[];
        const result = {} as any;
        settings.forEach(setting => {
            let value = setting.value;
            if (setting.type === 'json') {
                try {
                    value = JSON.parse(setting.value);
                } catch (e) {
                    value = setting.value;
                }
            } else if (setting.type === 'boolean') {
                value = setting.value === '1' || setting.value === true;
            } else if (setting.type === 'integer') {
                value = parseInt(setting.value);
            }
            result[setting.key] = value;
        });
        return result;
    },

    async getHeroData(settings: any) {
        return {
            name: settings['hero_name'] || 'Iqbal Adiatma',
            profile_image: settings['hero_profile_image'] || 'https://placehold.co/150x150/a855f7/ffffff?text=IA',
            typing_texts: settings['hero_typing_texts'] || ['Full Stack Developer', 'AI Enthusiast'],
            description: settings['hero_description'] || 'Seorang Full Stack Developer yang bersemangat dalam merancang aplikasi web modern.'
        };
    },

    async getAboutData(settings: any) {
        return {
            title: settings['about_title'] || 'Tentang Saya',
            subtitle: settings['about_subtitle'] || 'Passionate Full Stack Developer',
            description: settings['about_description'] || 'Halo! Saya Iqbal Muhammad Adiatma...'
        };
    },

    async getContactData(settings: any) {
        return {
            location: settings['contact_location'] || 'Indonesia, Central Java',
            whatsapp: settings['contact_whatsapp'] || '+62895403003558',
            email: settings['contact_email'] || 'computeritindonesia@gmail.com'
        };
    },

    async getTechnicalSkills() {
        return await query('SELECT * FROM skills WHERE is_active = 1 AND type = "technical" ORDER BY `order` ASC');
    },

    async getProfessionalSkills() {
        return await query('SELECT * FROM skills WHERE is_active = 1 AND type = "professional" ORDER BY `order` ASC');
    },

    async getTools() {
        return await query('SELECT * FROM tools WHERE is_active = 1 ORDER BY `order` ASC');
    },

    async getExperiences() {
        return await query('SELECT * FROM experiences WHERE is_active = 1 ORDER BY `order` ASC');
    },

    async getCertificates() {
        return await query('SELECT * FROM certificates WHERE is_active = 1 ORDER BY `order` ASC');
    },

    async getProjects(search = '', techFilters: string[] = []) {
        let sql = 'SELECT * FROM projects WHERE 1=1';
        const params = [];

        if (search) {
            sql += ' AND (title LIKE ? OR description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        if (techFilters.length > 0) {
            sql += ' AND (';
            sql += techFilters.map(() => 'JSON_CONTAINS(tech_stack, CAST(? AS JSON))').join(' OR ');
            sql += ')';
            params.push(...techFilters.map(t => `"${t}"`));
        }

        sql += ' ORDER BY is_featured DESC, created_at DESC';
        
        const projects = await query(sql, params) as any[];
        return projects.map(p => ({
            ...p,
            tech_stack: typeof p.tech_stack === 'string' ? JSON.parse(p.tech_stack) : (p.tech_stack || [])
        }));
    },

    async getAvailableTech() {
        const projects = await query('SELECT tech_stack FROM projects') as any[];
        const techSet = new Set<string>();
        projects.forEach(p => {
            const techs = typeof p.tech_stack === 'string' ? JSON.parse(p.tech_stack) : (p.tech_stack || []);
            if (Array.isArray(techs)) {
                techs.forEach(t => techSet.add(t));
            }
        });
        return Array.from(techSet);
    },

    async getAllPortfolioData() {
        const settings = await this.getAllSettings();
        const [hero, about, contact, technical_skills, professional_skills, tools, experiences, certificates, projects, availableTech] = await Promise.all([
            this.getHeroData(settings),
            this.getAboutData(settings),
            this.getContactData(settings),
            this.getTechnicalSkills(),
            this.getProfessionalSkills(),
            this.getTools(),
            this.getExperiences(),
            this.getCertificates(),
            this.getProjects(),
            this.getAvailableTech()
        ]);

        return {
            hero,
            about,
            contact,
            technical_skills,
            professional_skills,
            tools,
            experiences,
            certificates,
            projects,
            availableTech,
            featuredProjects: (projects as any[]).filter(p => p.is_featured),
            allProjects: projects
        };
    }
};
