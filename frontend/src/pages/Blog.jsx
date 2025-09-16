// File: frontend/src/pages/Blog.jsx
import React, { useState } from "react";
import { 
  Search, Calendar, Clock, ArrowRight, TrendingUp, 
  Filter, BookOpen, Tag, User, Eye, Heart, Share2,
  Zap, Target, Users, BarChart3
} from "lucide-react";
import { Link } from "react-router-dom";
import CTAButton from "@/components/CTAButton";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All Posts", count: 24 },
    { id: "automation", label: "Automation", count: 8 },
    { id: "ai", label: "AI & Machine Learning", count: 6 },
    { id: "case-studies", label: "Case Studies", count: 5 },
    { id: "industry-insights", label: "Industry Insights", count: 3 },
    { id: "tutorials", label: "Tutorials", count: 2 }
  ];

  const featuredPost = {
    title: "The Complete Guide to AI-Powered Sales Automation in 2025",
    excerpt: "Discover how leading companies are using artificial intelligence to revolutionize their sales processes, increase conversion rates by 40%, and reduce manual work by 60%.",
    image: "/api/placeholder/800/400",
    category: "AI",
    author: "Sarah Chen",
    authorImage: "/api/placeholder/40/40",
    date: "March 15, 2024",
    readTime: "12 min read",
    views: "2.4k",
    likes: 89,
    href: "/resources/blog/ai-sales-automation-guide-2025",
    featured: true
  };

  const blogPosts = [
    {
      title: "10 Common CRM Automation Mistakes (And How to Avoid Them)",
      excerpt: "Learn from the most frequent pitfalls we see businesses make when implementing CRM automation and get actionable tips to ensure your success.",
      image: "/api/placeholder/400/250",
      category: "Automation",
      author: "Michael Rodriguez",
      authorImage: "/api/placeholder/40/40", 
      date: "March 12, 2024",
      readTime: "8 min read",
      views: "1.8k",
      likes: 67,
      href: "/resources/blog/crm-automation-mistakes"
    },
    {
      title: "ROI Case Study: How TechFlow Increased Revenue by 180% with AI",
      excerpt: "A detailed breakdown of how TechFlow implemented our AI automation solutions and achieved remarkable growth in just 6 months.",
      image: "/api/placeholder/400/250",
      category: "Case Studies",
      author: "Jennifer Liu",
      authorImage: "/api/placeholder/40/40",
      date: "March 10, 2024", 
      readTime: "15 min read",
      views: "3.2k",
      likes: 124,
      href: "/resources/blog/techflow-case-study"
    },
    {
      title: "Building Your First Email Automation Sequence",
      excerpt: "Step-by-step tutorial for creating effective email automation that nurtures leads and converts them into paying customers.",
      image: "/api/placeholder/400/250",
      category: "Tutorials",
      author: "David Kim",
      authorImage: "/api/placeholder/40/40",
      date: "March 8, 2024",
      readTime: "10 min read", 
      views: "1.5k",
      likes: 43,
      href: "/resources/blog/email-automation-tutorial"
    },
    {
      title: "The Future of Work: How AI is Reshaping Small Business Operations", 
      excerpt: "Explore emerging trends in AI automation and what they mean for small and medium businesses looking to stay competitive.",
      image: "/api/placeholder/400/250",
      category: "Industry Insights",
      author: "Sarah Chen",
      authorImage: "/api/placeholder/40/40",
      date: "March 5, 2024",
      readTime: "7 min read",
      views: "2.1k", 
      likes: 78,
      href: "/resources/blog/future-of-ai-small-business"
    },
    {
      title: "Zapier vs. Make vs. Custom Solutions: Which is Right for You?",
      excerpt: "A comprehensive comparison of popular automation platforms and when to consider building custom solutions for your business.",
      image: "/api/placeholder/400/250",
      category: "Automation", 
      author: "Michael Rodriguez",
      authorImage: "/api/placeholder/40/40",
      date: "March 3, 2024",
      readTime: "12 min read",
      views: "2.7k",
      likes: 95,
      href: "/resources/blog/automation-platforms-comparison"
    },
    {
      title: "Machine Learning for Non-Technical Business Owners",
      excerpt: "Demystify machine learning and understand how it can be practically applied to solve real business problems without technical expertise.",
      image: "/api/placeholder/400/250", 
      category: "AI",
      author: "Jennifer Liu",
      authorImage: "/api/placeholder/40/40",
      date: "February 28, 2024",
      readTime: "9 min read",
      views: "1.9k",
      likes: 56,
      href: "/resources/blog/ml-for-business-owners"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "all" || post.category.toLowerCase().replace(/\s+/g, "-") === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const stats = [
    { icon: BookOpen, label: "Total Articles", value: "50+" },
    { icon: Users, label: "Monthly Readers", value: "25k+" }, 
    { icon: TrendingUp, label: "Avg. Engagement", value: "8.5%" },
    { icon: Clock, label: "New Content", value: "Weekly" }
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="container page-pad space-y-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-6 section-header-underline animate-in"
            style={{ color: 'var(--darkest-brown)' }}
          >
            AIzamo Blog
          </h1>
          <p className="text-xl max-w-4xl mx-auto leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
            Stay ahead with the latest automation trends, in-depth case studies, and practical guides to transform your business with AI.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2" size={20} style={{ color: 'var(--text-light)' }} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 text-lg focus:outline-none transition-all"
              style={{ 
                backgroundColor: 'var(--white)', 
                borderColor: 'var(--light-brown)',
                color: 'var(--text-primary)'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--medium-brown)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--light-brown)'}
            />
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map(stat => (
            <div key={stat.label} className="text-center p-6 rounded-2xl border-2 hover:shadow-lg transition-all" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center" 
                   style={{ backgroundColor: 'var(--medium-brown)' }}>
                <stat.icon size={24} color="white" />
              </div>
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{stat.value}</div>
              <div className="text-sm" style={{ color: 'var(--text-light)' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--medium-brown)' }}></div>
            <span className="text-sm font-semibold uppercase tracking-wide" style={{ color: 'var(--medium-brown)' }}>Featured Article</span>
          </div>
          
          <div className="rounded-3xl border-2 overflow-hidden hover:shadow-xl transition-all duration-300 group" 
               style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="text-white text-xs font-bold px-3 py-1 rounded-full"
                        style={{ backgroundColor: 'var(--medium-brown)' }}>
                    Featured
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-semibold px-2 py-1 rounded-full" 
                        style={{ backgroundColor: 'var(--medium-brown)', color: 'white' }}>
                    {featuredPost.category}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-light)' }}>{featuredPost.readTime}</span>
                </div>
                
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:opacity-90 transition-colors"
                    style={{ color: 'var(--text-primary)' }}>
                  {featuredPost.title}
                </h2>
                
                <p className="mb-6 leading-relaxed" style={{ color: 'var(--text-light)' }}>
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <img 
                      src={featuredPost.authorImage} 
                      alt={featuredPost.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium" style={{ color: 'var(--text-primary)' }}>{featuredPost.author}</div>
                      <div className="text-sm" style={{ color: 'var(--text-light)' }}>{featuredPost.date}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-light)' }}>
                    <div className="flex items-center gap-1">
                      <Eye size={16} />
                      {featuredPost.views}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={16} />
                      {featuredPost.likes}
                    </div>
                  </div>
                </div>
                
                <Link 
                  to={featuredPost.href}
                  className="inline-flex items-center gap-2 font-semibold group/link hover:underline"
                  style={{ color: 'var(--medium-brown)' }}
                >
                  Read Full Article
                  <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <Filter size={20} style={{ color: 'var(--text-light)' }} />
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Filter by Category</span>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-semibold transition-all ${
                  selectedCategory === category.id ? 'text-white' : 'hover:shadow-md'
                }`}
                style={selectedCategory === category.id 
                  ? { backgroundColor: 'var(--medium-brown)', borderColor: 'var(--medium-brown)' }
                  : { backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)', color: 'var(--text-primary)' }
                }
              >
                <span>{category.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  selectedCategory === category.id 
                    ? 'bg-white/20 text-white' 
                    : 'border'
                }`}
                style={selectedCategory !== category.id 
                  ? { borderColor: 'var(--light-brown)', color: 'var(--text-light)' }
                  : {}
                }>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredPosts.map((post, idx) => (
            <article key={idx} className="rounded-2xl border-2 overflow-hidden hover:shadow-lg transition-all duration-300 group" 
                     style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-semibold px-2 py-1 bg-white/90 rounded-full backdrop-blur-sm"
                        style={{ color: 'var(--text-primary)' }}>
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3 group-hover:opacity-90 transition-colors line-clamp-2"
                    style={{ color: 'var(--text-primary)' }}>
                  {post.title}
                </h3>
                
                <p className="mb-4 leading-relaxed line-clamp-3" style={{ color: 'var(--text-light)' }}>
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={post.authorImage} 
                    alt={post.author}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{post.author}</div>
                    <div className="text-xs" style={{ color: 'var(--text-light)' }}>{post.date}</div>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-light)' }}>{post.readTime}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--text-light)' }}>
                    <div className="flex items-center gap-1">
                      <Eye size={14} />
                      {post.views}
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={14} />
                      {post.likes}
                    </div>
                  </div>
                  
                  <Link 
                    to={post.href}
                    className="inline-flex items-center gap-1 font-medium text-sm group/link hover:underline"
                    style={{ color: 'var(--medium-brown)' }}
                  >
                    Read more 
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More & No Results */}
        {filteredPosts.length > 0 ? (
          <div className="text-center">
            <button className="px-8 py-3 border-2 rounded-xl font-medium hover:shadow-lg transition-all duration-300"
                    style={{ 
                      backgroundColor: 'var(--white)', 
                      borderColor: 'var(--medium-brown)', 
                      color: 'var(--medium-brown)' 
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'var(--medium-brown)';
                      e.target.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'var(--white)';
                      e.target.style.color = 'var(--medium-brown)';
                    }}>
              Load More Articles
            </button>
          </div>
        ) : (
          <div className="text-center py-16">
            <Search className="mx-auto mb-4" size={48} style={{ color: 'var(--text-light)' }} />
            <h3 className="text-xl font-medium mb-2" style={{ color: 'var(--text-primary)' }}>No articles found</h3>
            <p className="mb-6" style={{ color: 'var(--text-light)' }}>
              Try adjusting your search or select a different category
            </p>
            <button
              onClick={() => {setSearchQuery(""); setSelectedCategory("all");}}
              className="font-medium hover:underline"
              style={{ color: 'var(--medium-brown)' }}
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <section className="text-center py-16 px-8 rounded-2xl border-2" 
                 style={{ backgroundColor: 'var(--white)', borderColor: 'var(--light-brown)' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--darkest-brown)' }}>Ready to Automate Your Business?</h2>
            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Get expert automation insights delivered to your inbox and start transforming your business processes today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton
                label="Get Started Free"
                to="/get-started"
                variant="dark"
                size="lg"
                useNavLink
              />
              <CTAButton
                label="Subscribe to Blog"
                to="#newsletter"
                variant="light"
                size="lg"
                useNavLink
              />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}