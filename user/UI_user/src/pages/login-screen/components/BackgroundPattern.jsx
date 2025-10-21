import React from 'react';

const BackgroundPattern = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30"></div>
      
      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
          {/* Grid Pattern */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Decorative Circles */}
          <circle cx="100" cy="100" r="2" fill="currentColor" opacity="0.3" />
          <circle cx="300" cy="150" r="1.5" fill="currentColor" opacity="0.4" />
          <circle cx="150" cy="300" r="2.5" fill="currentColor" opacity="0.2" />
          <circle cx="350" cy="350" r="1" fill="currentColor" opacity="0.5" />
          
          {/* Decorative Lines */}
          <path d="M50,50 Q200,100 350,50" stroke="currentColor" strokeWidth="0.5" opacity="0.3" fill="none" />
          <path d="M50,350 Q200,300 350,350" stroke="currentColor" strokeWidth="0.5" opacity="0.2" fill="none" />
        </svg>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-primary/10 rounded-full animate-pulse"></div>
      <div className="absolute top-40 right-16 w-1 h-1 bg-accent/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-20 w-1.5 h-1.5 bg-primary/15 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 right-10 w-1 h-1 bg-accent/25 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      
      {/* Subtle Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent/5 rounded-full blur-3xl"></div>
    </div>
  );
};

export default BackgroundPattern;