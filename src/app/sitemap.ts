import { MetadataRoute } from 'next';
import { blogPrisma } from '@/lib/prisma';
import connectDB from '@/lib/mongoose';
import JobPosition from '@/models/JobPosition';
import CustomProject from '@/models/CustomProject';
import MarketingCaseStudy from '@/models/MarketingCaseStudy';
import { connectToDatabase } from '@/lib/mongodb';
import { publicBlogSlug } from '@/lib/blog-slug';
import { cleanSlug } from '@/lib/slug';
import { AUTOMATION_ITEMS } from '@/data/automation-items';

const BASE_URL = 'https://stitchbyte.in';
// Static pages have no per-page edit date, so use the build/regeneration time (sitemap revalidates hourly).
const NOW = new Date();

// Re-generate hourly so new posts/projects show up without a redeploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const routes: MetadataRoute.Sitemap = [
        { url: `${BASE_URL}/`, lastModified: NOW, changeFrequency: 'monthly', priority: 1 },
        { url: `${BASE_URL}/about`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/contact`, lastModified: NOW, changeFrequency: 'yearly', priority: 0.5 },
        { url: `${BASE_URL}/privacy`, lastModified: NOW, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${BASE_URL}/terms`, lastModified: NOW, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${BASE_URL}/refund-policy`, lastModified: NOW, changeFrequency: 'yearly', priority: 0.3 },
        { url: `${BASE_URL}/careers`, lastModified: NOW, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/customized`, lastModified: NOW, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/prebuilt`, lastModified: NOW, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ui-ux`, lastModified: NOW, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/work`, lastModified: NOW, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/ui-ux/gallery`, lastModified: NOW, changeFrequency: 'weekly', priority: 0.6 },
        { url: `${BASE_URL}/blog`, lastModified: NOW, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${BASE_URL}/website-development-company-in-jaipur`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/meta-ads-agency-jaipur`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/whatsapp-automation-agency-india`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/restaurant`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/reviews`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.6 },
        { url: `${BASE_URL}/automation`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/build`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/grow`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/pricing`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/business-launch-system`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/website-development`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/website-development-company-in-alwar`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/meta-ads-agency-in-alwar`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/digital-marketing-agency-in-alwar-bhiwadi`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/shopify-development`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/custom-software`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/seo`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/meta-ads`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/digital-marketing`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/industries/ecommerce`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/industries/hospitality`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/industries/local-business`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/industries/startups`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${BASE_URL}/industries/real-estate`, lastModified: NOW, changeFrequency: 'monthly', priority: 0.8 },
        ...AUTOMATION_ITEMS.map((item) => ({
            url: `${BASE_URL}/automation/${item.slug}`,
            lastModified: NOW,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
    ];

    // Try fetching Blogs
    try {
        const blogs = await blogPrisma.blog.findMany({
            where: { status: 'published' },
            select: { slug: true, title: true, updatedAt: true },
        });
        blogs.forEach((blog) => {
            routes.push({
                url: `${BASE_URL}/blog/${publicBlogSlug(blog.title, blog.slug)}`,
                lastModified: blog.updatedAt,
                changeFrequency: 'monthly',
                priority: 0.7,
            });
        });
    } catch (error) {
        console.error('Error fetching blogs for sitemap:', error);
    }

    // Try fetching jobs, custom projects, and case studies (Mongoose)
    try {
        await connectDB();

        const jobs = await JobPosition.find({ isActive: true }).select('slug updatedAt');
        jobs.forEach((job) => {
            routes.push({
                url: `${BASE_URL}/careers/${job.slug || job._id}`,
                lastModified: job.updatedAt,
                changeFrequency: 'monthly',
                priority: 0.7,
            });
        });

        // Fixed route folder name to match [slug] directory (/customized/ instead of /custom-projects/)
        const projects = await CustomProject.find({ isActive: true }).select('slug updatedAt');
        projects.forEach((project) => {
            routes.push({
                url: `${BASE_URL}/customized/${project.slug ? cleanSlug(project.slug) : project._id}`,
                lastModified: project.updatedAt,
                changeFrequency: 'monthly',
                priority: 0.7,
            });
        });

        // Add dynamic marketing case studies (performance + seo)
        const studies = await MarketingCaseStudy.find({ isActive: true }).select('slug updatedAt');
        studies.forEach((study) => {
            routes.push({
                url: `${BASE_URL}/marketing/${study.slug || study._id}`,
                lastModified: study.updatedAt,
                changeFrequency: 'monthly',
                priority: 0.7,
            });
        });
    } catch (error) {
        console.error('Error fetching mongoose models for sitemap:', error);
    }

    // Try fetching prebuilt products (MongoDB Driver)
    try {
        const { db } = await connectToDatabase();
        const products = await db.collection('prebuilt_products')
            .find({ isActive: true })
            .project({ id: 1, updatedAt: 1 })
            .toArray();

        products.forEach((product) => {
            routes.push({
                url: `${BASE_URL}/prebuilt/${product.id}`,
                lastModified: product.updatedAt,
                changeFrequency: 'monthly',
                priority: 0.7,
            });
        });
    } catch (error) {
        console.error('Error fetching prebuilt products for sitemap:', error);
    }

    return routes;
}
