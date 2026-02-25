import React, { useState, useEffect } from 'react';

// --- ICON REPLACEMENTS (Using Unicode/Text) ---
// Corrected JSX syntax to ensure all return a proper single element or fragment


// --- IMAGE PLACEHOLDER HELPER ---
const getCategoryPlaceholder = (category) => {
    switch (category) {
        case 'Personal Growth Blogs': return "https://i.pinimg.com/1200x/88/e6/1c/88e61c1ba8f484c31c7fd90bb672b315.jpg";
        case 'Tech Blogs': return "https://i.pinimg.com/1200x/1e/e6/54/1ee654f04d664cf6d985c4fd8996a38e.jpg";
        case 'Travel Blogs': return "https://i.pinimg.com/736x/99/40/e8/9940e88f12ec52cce1d99e391eba0fac.jpg";
        case 'Creative Life': return "https://i.pinimg.com/736x/a2/ef/7b/a2ef7bdef4126e5f299883f6168c0331.jpg";
        default: return "https://placehold.co/600x350/5b21b6/ffffff?text=Bits+&+Beyond";
    }
};

// Fallback image in case the placeholder fails
const handleError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://placehold.co/600x350/808080/ffffff?text=Image+Error";
};

// --- MOCK BLOG DATA (Updated with Categories) ---
const mockPosts = [
  {
    id: 1,
    title: "The Urge to Learn Everything (or The Art of Being Average at Everything)",
    date: "📆 October 17, 2025",
    category: "Personal Growth Blogs",
    summary: "“Coding today, dancing tomorrow, vlogging the day after… and somehow, I’m still figuring it all out.” 😅",
    content: `
      <p class="post-content-paragraph">
        Lately, I’ve been thinking about how I have this constant urge to learn everything. One day it’s coding, the next it’s design, video editing, dancing, vlogging, psychology, or maybe even how to bake bread from scratch.
Some of these I’m good at. Others… not so much. But here’s the thing — I’m a quick learner. I pick up things fast, even if I’m not perfect at them yet.
      </p>
      <h3 class="post-content-subtitle">“Jack of all trades, Master of none :) ”</h3>
      <p class="post-content-paragraph">
        Somewhere in all this curiosity, I realized something: being “average at everything” isn’t a flaw — it’s kind of an art. You know what I mean right :) It means I’m exploring, experimenting, and connecting ideas from different worlds. It means growth isn’t just about mastering one thing; it’s about learning enough to create, adapt, and enjoy the process. Maybe I don’t have one big skill that defines me. Maybe I’m just a mix of small, half-baked skills that make me me. And honestly? I think that’s perfectly fine. 🌻
    `,
    tags: ["Hobbies", "CodingLife", "Curiosity", "BeingAverageIsOkay"]
  },
  {
    id: 2,
    title: "Why I Love Front-End Development",
    date: "📆 August 22, 2025",
    category: "Tech Blogs",
    summary: "My journey into front-end and how it fuels my creativity.",
    content: `
      <p class="post-content-paragraph">
        Front-end development is where creativity meets logic — and that’s why I love it. Every line of code feels like painting on a digital canvas. From colors and fonts to buttons and animations, I get to build experiences people can see and interact with.
I started learning front-end development at Technical Hub, and it’s been an amazing journey. I learned to turn ideas into real websites, make them look good, and keep them easy to use.
What excites me most is the instant feedback. Write some HTML, CSS, or JavaScript, hit refresh, and you see your idea come to life. It’s satisfying and fun.
      </p>
      <h3 class="post-content-subtitle">Where creativity meets code, and ideas come to life.</h3>
      <p class="post-content-paragraph">
        I also love the challenge. Front-end development isn’t just about looks — it’s about solving problems. Making pages responsive, interactions smooth, and everything intuitive feels like solving a puzzle.
The possibilities are endless. With tools like React, Vue, Figma, and animation libraries, you can create almost anything. The internet is your playground.
In short, I love front-end development because it combines creativity, problem-solving, and instant results. It’s challenging, fun, and rewarding
      </p>
    `,
    tags: ["FrontEndDevelopment", "WebDevelopment","React", "CreativityInCode"]
  },
  {
    id: 3,
    title: "Small Trip to Maredmalli",
    date: "📆 december 25, 2024",
    category: "Travel Blogs",
    summary: "Nature, waterfalls, and moments worth remembering.",
    content: `
      <p class="post-content-paragraph">
        Last weekend, I visited Maredmalli with my joint family, and it was amazing. The place is full of greenery and feels like a peaceful escape from the city.
The journey was exciting. As we got closer, the air became fresh, the trees taller, and the sound of birds and water more relaxing. It felt like stepping into another world.
The best part was the Maredmalli Waterfalls. Seeing the water fall from the rocks, feeling the mist on my face, and listening to the sound was unforgettable. I took a lot of photos and even vlogged the whole trip, though I don’t have a YouTube channel to share it yet.
      </p>
      <h3 class="post-content-subtitle">Family, nature, and beautiful memories.”</h3>
      <p class="post-content-paragraph">
        I also explored the nearby trails. Every corner had something new — small streams, bridges, and quiet spots to relax.
What I loved most was being in the moment. No work, no notifications — just nature, family, and fun.
Maredmalli is not just a place; it’s a reminder to slow down, enjoy nature, and appreciate simple moments. I left feeling refreshed and happy, already planning my next visit. 🌿
      </p>
    `,
    tags: ["MaredmalliTrip", "FamilyTravel", "TravelVlog", "ImagenaryYoutuber"]
  },
  {
    id: 4,
    title: "Productivity Hacks for Engineerng/Degree Student (AIML Focus)",
    date: "📆 September 9, 2025",
    category: "Creative Life",
    summary: "Being a CSE student with an AIML focus is exciting—but staying productive is the real challenge.",
    content: `
      <p class="post-content-paragraph">
        Learning AI/ML isn’t just for CSE students — it’s for anyone curious about technology, whether you’re in ECE, MECH, or any other branch. But balancing AI/ML projects with regular coursework can be challenging. Here are some productivity hacks that help:
      </p>
      <h3 class="post-content-subtitle">Boost your learning with these productivity hacks.</h3>
      <p class="post-content-paragraph">
        1. Plan Your Day
Start with a simple to-do list. Prioritize tasks by deadlines and importance. Break big projects into smaller chunks — it makes them easier to handle.
</P>
2. Focused Study Sessions
Use the Pomodoro technique — study for 25–30 minutes, then take a 5-minute break. Short, focused sessions help you retain more and avoid burnout.
</P>
3. Limit Distractions
Keep your phone away or use apps that block notifications while studying. Even small distractions can eat up a lot of time.
</P>
4. Hands-On Practice
AI/ML concepts become clear only when you apply them. Work on small projects, Kaggle datasets, or mini-experiments. Practical work beats theory every time.
</P>
5. Use Resources Wisely
Leverage online tutorials, courses, forums, GitHub, and YouTube. They can save hours of struggle if used smartly.
</P>
6. Track Your Progress
Keep a record of what you’ve learned and projects you’ve completed. It motivates you and helps plan your next steps.
and Lastly, </P>
7. Take Care of Yourself 😊
Sleep, exercise, and short breaks matter. A fresh mind is more productive than an exhausted one.
    `,
    tags: ["Productivity", "StudentLife", "LifeHacks", "Motivation"]
  },
  {
    id: 5,
    title: "Love ❣️, Friendship 🧑‍🤝‍🧑, Family 👨‍👩‍👧‍👦",
    date: "📆 October 13, 2025",
    category: "Personal Growth Blogs",
    summary: "Life feels richer with love, friendship, and family by your side.",
    content: `
      <p class="post-content-paragraph">
      Life feels complete when we have love, friendship, and family around us. They are the people who make ordinary days special and tough days easier.
      </p>
      <h3 class="post-content-subtitle"> The people who make every moment meaningful.”</h3>
      <p class="post-content-paragraph">
      Family is where we learn values, feel supported, and find comfort. My dad and mom have always supported me and given me the freedom to explore, learn, and grow on my own. Their guidance and trust mean a lot, and I’m truly grateful for them.
Friendship brings joy, laughter, and unforgettable memories. I’ve been lucky to have good friends who are always there for me, making life colorful and fun.
Love is different for everyone. I haven’t found the love of my life yet, but I believe love is about compatibility, understanding, and respect. The way people see love has changed a lot in this generation — it’s not always deep or lasting anymore. But I trust that Allah will give the best at the right time. True love is patient, kind, and built on a strong foundation, not just feelings.
Together, love, friendship, and family create a sense of belonging. They remind us that life is not just about achievements or success, but about relationships, shared moments, and heartfelt connections.
No matter how busy life gets, spending time with these people brings happiness that nothing else can replace.
    `,
    tags: ["FamilyLove", "FriendshipGoals", "LifeAndLove", "HeartfeltLove"]
  },
];

// --- UTILITY COMPONENTS ---

const Navigation = ({ currentPage, setPage, isDarkMode, toggleDarkMode }) => {
  const NavButton = ({ target, label }) => (
    <button
      className={`nav-button ${currentPage === target ? 'active' : ''}`}
      onClick={() => setPage(target)}
      aria-current={currentPage === target ? 'page' : undefined}
    >
      {label}
    </button>
  );

  return (
    <nav className="nav-bar">
      <div className="nav-links">
        <NavButton target="home" label="Home"  />
        <NavButton target="blog" label="Blog" />
        <NavButton target="about" label="About Me" />
      </div>
      <button 
        className="dark-mode-toggle" 
        onClick={toggleDarkMode} 
        aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
       🌙
      </button>
    </nav>
  );
};

// --- CONTENT COMPONENTS ---

/**
 * Renders the main landing page with an animated header and highlights.
 */
const Home = ({ onViewPost, posts }) => {
  const latestPost = posts[0];

  return (
    <div className="home-container slide-up-fade-in">
      <h1 className="home-title">
        <span className="animated-text-wrap">
          Hey, I’m <span className="name-highlight">Sana</span> 
        </span>
        <span className="animated-text-wrap sub-text">
          a <span className="category-highlight tech-color">Tech Explorer</span> and <span className="category-highlight creative-color">Creative Mind</span>.
        </span>
      </h1>

      <section className="home-section">
        <h2 className="section-heading">Latest Thought: "{latestPost.category}"</h2>
        <div className="home-card" onClick={() => onViewPost(latestPost)}>
          <img 
            src={getCategoryPlaceholder(latestPost.category)} 
            alt={`Image for ${latestPost.category}`} 
            className="post-image home-card-image"
            onError={handleError}
          />
          <h3 className="home-card-title">{latestPost.title}</h3>
          <p className="home-card-summary">{latestPost.summary}</p>
          <div className="post-meta">
            
            <span>{latestPost.date}</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <h2 className="section-heading">Bits & Beyond Mission</h2>
        <p className="mission-text">
         Bits & Beyond is my space to share my journey of learning, creating, and growing. The <strong>Bits</strong> reflect my passion for coding and development—from exploring front-end design, Python projects, and tech experiments that help me improve as a learner and creator.
The <strong>Beyond </strong> captures everything that shapes me outside the code—my love for video editing, travel stories, and reflections on personal growth and creativity.
        </p>
      </section>
    </div>
  );
};

/**
 * Renders the About Me section.
 */
const AboutMe = () => {
  return (
    <div className="about-container slide-up-fade-in">
      <h1 className="about-title">❤️ About Sana: The Blend of Logic and Life</h1>
      <section className="about-section">
        <h2 className="section-heading-secondary">My Journey: Bits</h2>
        <p className="about-paragraph">
         For me, technology isn’t just about coding — it’s about understanding how logic shapes the world. As a CSE (AIML) student, I’m constantly exploring how small bits of knowledge come together to create something intelligent. From learning Python and Java to discovering the magic behind AI concepts, Bits represent my curiosity, growth, and the excitement of learning something new every day.
They’re the foundation of how I think, learn, and build my path in tech.
        </p>
      </section>

      <section className="about-section">
        <h2 className="section-heading-secondary">The Creative Beyond</h2>
        <p className="about-paragraph">
          When the terminal closes, the adventure begins. When I’m not coding, I’m creating. I love video editing, traveling to new places, Vlogging, and discovering fresh perspectives that spark new ideas.
The Beyond represents everything outside the screen — the stories, emotions, and experiences that make life meaningful. It’s where I capture memories, fuel inspiration, and stay connected to the world beyond code.
        </p>
      </section>

      <div className="contact-box">
        <p>I'm always open to collaborations or a friendly chat! 😊 Reach out:</p>
        <a href="mailto:sanafarhat005@gmail.com?subject=Hello Sana&body=Hi Sana, I visited your blog..."
         className="contact-link">sanafarhat005@gmail.com</a>
        <a href="https://www.linkedin.com/in/sana-farhat-syed-80132a298" className="contact-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </div>
  );
};

/**
 * Renders the full blog post list (same as previous list view, but now filtered/categorized).
 */
const BlogList = ({ posts, onViewPost }) => {

  // Simple category filtering logic
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Tech Blogs', 'Travel Blogs', 'Creative Life','Personal Growth Blogs'];

  const filteredPosts = posts.filter(post => 
    filter === 'All' || post.category === filter
  );

  return (
    <div className="blog-list-view slide-up-fade-in">
        <h1 className="page-title-secondary">My Digital Archive: Code & Creativity</h1>
        
        <div className="filter-container">
            {categories.map(cat => (
                <button 
                    key={cat}
                    className={`filter-button ${filter === cat ? 'active' : ''}`}
                    onClick={() => setFilter(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>

        <div className="post-list-grid">
            {filteredPosts.map((post) => (
              <PostCard 
                key={post.id} 
                post={post} 
                onViewPost={onViewPost} 
              />
            ))}
        </div>
    </div>
  );
}

/**
 * Renders a single blog post summary card.
 */
const PostCard = ({ post, onViewPost }) => {
  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Tech Blogs': return ;
      case 'Travel Blogs': return ;
      case 'Creative Life': return ;
      default: return ;
    }
  };

  return (
    <div
      className="post-card"
      onClick={() => onViewPost(post)}
      aria-label={`Read ${post.title}`}
      tabIndex="0"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onViewPost(post);
      }}
    >
      <img 
        src={getCategoryPlaceholder(post.category)} 
        alt={`Cover image for ${post.title}`} 
        className="post-image"
        onError={handleError}
      />
      
      <div className="post-category-meta">
        <span className="post-category-label">{post.category}</span>
      </div>
      <h2 className="post-card-title">{post.title}</h2>
      <p className="post-card-summary">{post.summary}</p>
      <div className="post-meta">
        
        <span>{post.date}</span>
      </div>
      <div className="post-tags-container">
        {post.tags.map((tag, index) => (
          <span key={index} className="post-tag">#{tag}</span>
        ))}
      </div>
    </div>
  );
};

/**
 * Renders the full content of a selected blog post.
 */
const PostDetail = ({ post, onBack }) => {
  if (!post) return <div className="loading-container"></div>;

  return (
    <div className="post-detail-container slide-up-fade-in">
      <button
        onClick={onBack}
        className="back-button"
        aria-label="Go back to all posts"
      >
        ⬅Back to All Posts
      </button>

      <span className="detail-category-label">{post.category}</span>

      <h1 className="post-detail-title">
        {post.title}
      </h1>
      <div className="post-meta post-meta-detail">
        
        <span className="font-medium">{post.date}</span>
      </div>

      <img 
        src={getCategoryPlaceholder(post.category)} 
        alt={`Cover image for ${post.title}`} 
        className="post-detail-image"
        onError={handleError}
      />

      <div
        className="post-content-body"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
      
      <div className="post-tags-detail-container">
        {post.tags.map((tag, index) => (
          <span
            key={index}
            className="post-tag-detail"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};


// --- MAIN APP COMPONENT ---
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Set dark class on body/root element for global CSS application
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Handles internal routing/view changes
  const setPage = (page) => {
    // If navigating away from a detail view, clear selectedPost first
    if (selectedPost) {
        setSelectedPost(null);
    }
    // Handle animation
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentPage(page);
      setIsAnimating(false);
    }, 300); 
  };

  const handleViewPost = (post) => {
    setIsAnimating(true);
    setTimeout(() => {
      // setCurrentPage('blog'); // Ensure nav highlights 'Blog'
      setSelectedPost(post);
      setIsAnimating(false);
    }, 300);
  };

  const handleBack = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setSelectedPost(null);
      // Keep currentPage as 'blog' to stay on the list view
      setIsAnimating(false);
    }, 300);
  };

  const renderContent = () => {
    if (selectedPost) {
      return <PostDetail post={selectedPost} onBack={handleBack} />;
    }

    switch (currentPage) {
      case 'home':
        // Pass handleViewPost to Home to click into the latest post
        return <Home onViewPost={handleViewPost} posts={mockPosts} />;
      case 'about':
        return <AboutMe />;
      case 'blog':
        // Show the filtered list
        return <BlogList onViewPost={handleViewPost} posts={mockPosts} />;
      default:
        return <Home onViewPost={handleViewPost} posts={mockPosts} />;
    }
  };

  return (
    <div className="app-container">
      
      {/* Custom Styles (Pure CSS) for Theme, Layout, and Animation */}
      <style>{`
        /* --- Root Variables: Light Mode (Default) --- */
        :root {
            --color-bg-primary: #f5f7fa; /* Light Blue-Gray */
            --color-bg-secondary: #ffffff;
            --color-indigo: #5b21b6; /* Deep Violet */
            --color-indigo-light: #f5f3ff;
            --color-text-dark: #1f2937;
            --color-text-medium: #6b7280;
            --color-text-highlight: #7c3aed; /* Bright Violet */
            --color-yellow: #f59e0b;
            --color-border-light: #e5e7eb;
            --shadow-base: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06);
            --shadow-hover: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.05);
            --shadow-primary-accent: 0 0 15px rgba(91, 33, 178, 0.2);
            --color-tech: #0369a1;
            --color-travel: #d97706;
            --color-creative: #dc2626;
        }

        /* --- Dark Mode Variables --- */
        .dark {
            --color-bg-primary: #111827;
            --color-bg-secondary: #1f2937;
            --color-indigo: #a78bfa; /* Lighter Purple for Dark bg */
            --color-indigo-light: #374151; 
            --color-text-dark: #f3f4f6;
            --color-text-medium: #a1a1aa;
            --color-text-highlight: #c4b5fd;
            --color-yellow: #fcd34d;
            --color-border-light: #374151;
            --shadow-base: 0 4px 6px -1px rgba(255, 255, 255, 0.05), 0 2px 4px -2px rgba(255, 255, 255, 0.03);
            --shadow-hover: 0 10px 15px -3px rgba(255, 255, 255, 0.1), 0 4px 6px -4px rgba(255, 255, 255, 0.05);
            --shadow-primary-accent: 0 0 15px rgba(167, 139, 250, 0.2);
            --color-tech: #38bdf8;
            --color-travel: #fbbf24;
            --color-creative: #f87171;
        }
        
        /* --- Base and Utility Styles --- */
        
        /* Scrollbar Hiding for a Cleaner Look */
        /* Apply to the main scrolling containers (html and body) to hide the native bar */
        body::-webkit-scrollbar, html::-webkit-scrollbar {
            width: 0;
            height: 0;
            display: none; 
        }
        body, html {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
            overflow-x: hidden; /* Ensure no horizontal scrolling on main viewport */
        }

        /* Ensure the main app container itself doesn't have a visible scrollbar */
        .app-container::-webkit-scrollbar {
            width: 0;
            height: 0;
            display: none; 
        }
        .app-container {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
            overflow-x: hidden; /* Prevent horizontal scrollbar */
            overflow-y: auto; /* Enable vertical scrolling */
            width: 100vw;
            max-width: 100vw;
            min-height: 100vh;
            background-color: var(--color-bg-primary);
            padding: 1rem;
            font-family: 'Inter', sans-serif;
            box-sizing: border-box;
            color: var(--color-text-dark);
            transition: all 0.3s ease;
        }
        @media (min-width: 640px) { 
            .app-container {
                padding: 2rem;
            }
        }
        .icon-small { margin-right: 0.25rem; }
        .icon-medium { margin-right: 0.5rem; }

        /* Icon Colors */
        .category-tech { color: var(--color-tech); }
        .category-travel { color: var(--color-travel); }
        .category-creative { color: var(--color-creative); }

        /* --- Image Styles --- */
        .post-image {
            width: 100%;
            height: 320px; /* Fixed height for consistent cards */
            object-fit: cover;
            border-radius: 0.5rem;
            margin-bottom: 1rem;
            border: 1px solid var(--color-border-light);
            transition: transform 0.3s ease;
        }
        .home-card-image {
             height: 500px;
        }
        .post-card:hover .post-image {
            transform: scale(1.02);
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        .post-detail-image {
            width: 100%;
            max-height: 500px;
            object-fit: cover;
            border-radius: 0.75rem;
            margin-top: 1.5rem;
            margin-bottom: 2rem;
            box-shadow: var(--shadow-base);
        }

        /* --- Navigation Bar --- */
        .nav-bar {
            background-color: var(--color-bg-secondary);
            position: sticky;
            top: 0;
            z-index: 20;
            border-radius: 0.75rem;
            margin-bottom: 2rem;
            padding: 0.5rem 1rem;
            box-shadow: var(--shadow-base);
            max-width: 72rem;
            margin-left: auto;
            margin-right: auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .nav-links {
            display: flex;
            gap: 0.5rem;
        }
        .nav-button {
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            background: none;
            border: none;
            cursor: pointer;
            font-weight: 500;
            color: var(--color-text-medium);
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
        }
        .nav-button:hover {
            color: var(--color-text-dark);
            background-color: var(--color-indigo-light);
        }
        .nav-button.active {
            background-color: var(--color-indigo);
            color: var(--color-bg-secondary);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        /* Dark Mode Toggle */
        .dark-mode-toggle {
            background-color: var(--color-bg-primary);
            color: var(--color-text-dark);
            border: 1px solid var(--color-border-light);
            padding: 0.5rem;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 1.25rem;
            line-height: 1;
        }
        .dark-mode-toggle:hover {
            box-shadow: var(--shadow-primary-accent);
        }

        /* --- Global Layout --- */
        .main-content {
            max-width: 78rem;
            margin-left: auto;
            margin-right: auto;
        }
        .page-title-secondary {
            font-size: 2rem;
            font-weight: 800;
            color: var(--color-indigo);
            margin-bottom: 1.5rem;
            text-align: center;
        }

        /* --- Home Page Styles --- */
        .home-container {
            text-align: center;
            padding: 2rem;
        }
        .home-title {
            font-size: 2.5rem;
            font-weight: 900;
            color: var(--color-text-dark);
            line-height: 1.3;
            margin-bottom: 3rem;
        }
        @media (min-width: 768px) {
            .home-title { font-size: 3.5rem; }
        }
        .animated-text-wrap {
            display: block;
            opacity: 0;
            animation: textFadeIn 0.8s forwards;
        }
        .animated-text-wrap.sub-text {
            font-size: 0.7em;
            font-weight: 700;
            margin-top: 0.5rem;
            animation-delay: 0.4s;
            color: var(--color-text-medium);
        }
        .name-highlight { color: var(--color-text-highlight); }
        .category-highlight { font-weight: 900; }
        .tech-color { color: var(--color-tech); }
        .creative-color { color: var(--color-creative); }

        .home-section {
            margin-bottom: 3rem;
            padding: 1rem;
        }
        .section-heading {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--color-indigo);
            margin-bottom: 1rem;
        }
        .mission-text {
            max-width: 45rem;
            margin: 0 auto;
            font-size: 1.125rem;
            line-height: 1.7;
            color: var(--color-text-medium);
        }

        .home-card {
            background-color: var(--color-bg-secondary);
            padding: 1.5rem;
            border-radius: 0.75rem;
            box-shadow: var(--shadow-base);
            transition: all 0.3s ease;
            cursor: pointer;
            border: 3px solid var(--color-tech);
            max-width: 45rem;
            margin: 0 auto;
        }
        .home-card:hover {
            box-shadow: var(--shadow-hover);
            transform: translateY(-5px);
        }
        .home-card-title {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--color-text-dark);
            margin-bottom: 0.5rem;
        }
        .home-card-summary {
            color: var(--color-text-medium);
            margin-bottom: 1rem;
            font-size: 0.95rem;
        }
        
        /* --- About Me Styles --- */
        .about-container {
            padding: 2rem;
            max-width: 60rem;
            margin: 0 auto;
            background-color: var(--color-bg-secondary);
            border-radius: 1rem;
            box-shadow: var(--shadow-base);
        }
        .about-title {
            font-size: 2rem;
            font-weight: 900;
            color: var(--color-indigo);
            margin-bottom: 2rem;
            border-bottom: 2px solid var(--color-border-light);
            padding-bottom: 1rem;
        }
        .about-section {
            margin-bottom: 2rem;
        }
        .section-heading-secondary {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--color-text-dark);
            margin-bottom: 0.75rem;
            border-bottom: 4px double var(--color-text-highlight);
            padding-left: 0.75rem;
        }
        .about-paragraph {
            font-size: 1.125rem;
            line-height: 1.7;
            color: var(--color-text-medium);
        }
        .contact-box {
            margin-top: 2.5rem;
            padding: 1.5rem;
            border: 1px dashed var(--color-indigo);
            border-radius: 0.5rem;
            text-align: center;
            background-color: var(--color-indigo-light);
            color: var(--color-text-dark);
        }
        .contact-link {
            display: inline-block;
            margin-top: 0.5rem;
            font-weight: 600;
            color: var(--color-indigo);
            text-decoration: none;
            padding: 0.25rem 0.5rem;
            border-bottom: 2px solid var(--color-indigo);
            transition: all 0.2s;
        }
        .contact-link:hover {
            background-color: rgba(91, 33, 178, 0.1);
        }


        /* --- Blog List and Post Card Styles --- */
        .post-list-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        @media (min-width: 768px) { 
            .post-list-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) { 
            .post-list-grid { grid-template-columns: repeat(3, 1fr); }
        }

        .post-card {
            background-color: var(--color-bg-secondary);
            padding: 1.5rem;
            padding-top: 0.5rem; /* Reduced top padding to accommodate image */
            border-radius: 0.75rem;
            box-shadow: var(--shadow-base);
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            cursor: pointer;
            border: 1px solid var(--color-border-light);
            transform: translateY(0);
            overflow: hidden; /* important for image border radius to work */
        }
        .post-card:hover {
            box-shadow: var(--shadow-hover);
            transform: translateY(-0.5rem);
        }
        .post-category-meta {
            display: flex;
            align-items: center;
            font-size: 0.875rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
            margin-top: 0.5rem;
        }
        .post-category-label {
            color: var(--color-text-dark);
            margin-left: 0.25rem;
        }
        .post-card-title {
            font-size: 1.25rem;
            font-weight: 800;
            color: var(--color-text-dark);
            margin-bottom: 0.5rem;
            line-height: 1.4;
        }
        .post-meta {
            display: flex;
            align-items: center;
            font-size: 0.875rem;
            color: var(--color-text-medium);
            margin-bottom: 0.75rem;
        }
        .post-tags-container {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            border-top: 1px solid var(--color-border-light);
            padding-top: 0.75rem;
            margin-top: 1rem;
        }
        .post-tag {
            background-color: var(--color-indigo-light);
            color: var(--color-indigo);
            font-size: 0.75rem;
            font-weight: 500;
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            transition: background-color 0.2s;
        }
        .post-tag:hover {
            background-color: rgba(91, 33, 178, 0.1);
        }


        /* --- Filtering Styles --- */
        .filter-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2.5rem;
        }
        .filter-button {
            padding: 0.5rem 1.25rem;
            border-radius: 9999px;
            border: 1px solid var(--color-border-light);
            background-color: var(--color-bg-secondary);
            color: var(--color-text-medium);
            cursor: pointer;
            transition: all 0.2s;
            font-weight: 600;
        }
        .filter-button:hover {
            border-color: var(--color-indigo);
        }
        .filter-button.active {
            background-color: var(--color-indigo);
            color: var(--color-bg-secondary);
            border-color: var(--color-indigo);
            box-shadow: 0 3px 5px rgba(91, 33, 178, 0.3);
        }
        
        /* --- Post Detail Styles (inherited from previous version) --- */
        .post-detail-container {
            padding: 2rem;
            background-color: var(--color-bg-secondary);
            border-radius: 1rem;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
            max-width: 56rem;
            margin-left: auto;
            margin-right: auto;
            border: 1px solid var(--color-indigo-light);
        }
        .back-button {
            display: flex;
            align-items: center;
            color: var(--color-indigo);
            transition: color 0.2s;
            margin-bottom: 1.5rem;
            font-weight: 600;
            background: none;
            border: none;
            cursor: pointer;
            padding: 0.25rem 0;
            font-size: 1.125rem;
        }
        .detail-category-label {
            display: inline-block;
            background-color: var(--color-indigo);
            color: var(--color-bg-secondary);
            font-weight: 700;
            padding: 0.3rem 1rem;
            border-radius: 9999px;
            margin-bottom: 1rem;
            font-size: 0.875rem;
        }
        .post-detail-title {
            font-size: 2.5rem;
            font-weight: 900;
            color: var(--color-text-dark);
            margin-bottom: 1rem;
            line-height: 1.25;
        }
        .post-meta-detail {
            font-size: 1rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid var(--color-border-light);
            padding-bottom: 1rem;
            color: var(--color-text-medium);
        }
        .post-content-body {
            line-height: 1.8;
            color: var(--color-text-dark);
            font-size: 1.125rem;
            max-width: 100%;
        }
        .post-content-body h3 {
            font-size: 1.5rem;
            font-weight: 700;
            margin-top: 2rem;
            margin-bottom: 0.75rem;
            color: var(--color-indigo);
        }
        .post-content-body p {
            margin-bottom: 1.5rem;
        }
        .post-tags-detail-container {
            margin-top: 2rem;
            padding-top: 1.5rem;
            border-top: 1px solid var(--color-border-light);
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        .post-tag-detail {
            background-color: var(--color-indigo-light);
            color: var(--color-indigo);
            font-size: 0.875rem;
            font-weight: 500;
            padding: 0.25rem 1rem;
            border-radius: 9999px;
            transition: background-color 0.2s;
        }


        /* --- Animation Keyframes --- */
        @keyframes slideUpFadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .slide-up-fade-in {
          animation: slideUpFadeIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        @keyframes textFadeIn {
          0% { opacity: 0; transform: translateX(-10px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        
        /* Animation Overlay */
        .animation-overlay {
          position: fixed;
          inset: 0;
          background-color: var(--color-bg-primary); 
          opacity: 0.5;
          z-index: 50; /* Higher than nav bar */
          transition: opacity 0.3s;
          pointer-events: none;
        }
      `}</style>
      
      {/* Navigation Header */}
      <Navigation 
        currentPage={currentPage} 
        setPage={setPage} 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode}
      />

      <main className="main-content">
        {/* Render the appropriate view based on state */}
        {renderContent()}
      </main>

      {/* Animation Overlay for smoother page transitions */}
      {isAnimating && (
        <div 
          className="animation-overlay"
        />
      )}
    </div>
  );
};

export default App;