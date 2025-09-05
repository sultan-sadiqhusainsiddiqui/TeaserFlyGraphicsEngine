# Contributing to Teaserfly React

Thank you for your interest in contributing to Teaserfly React! This document provides guidelines and information for contributors.

## 🚀 Getting Started

> 🚨 **CRITICAL**: Before contributing, read [SYSTEM_CONFIG.md](SYSTEM_CONFIG.md) for essential system architecture, naming conventions, and compatibility requirements that ensure future-proofing.

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Development Setup
```bash
git clone https://github.com/fsgiven/teaserfly-react.git
cd teaserfly-react
npm install
npm run dev
```

## 🎯 Ways to Contribute

### 1. **Bug Reports**
- Use the bug report template
- Include steps to reproduce
- Provide URL parameters if applicable
- Add screenshots when helpful

### 2. **Feature Requests**
- Use the feature request template
- Describe the problem you're solving
- Consider impact on existing functionality
- Provide mockups or examples if possible

### 3. **New Template Families**
- Use the template request template
- Research asset requirements
- Consider color scheme needs
- Plan URL parameter integration

### 4. **Code Contributions**
- Follow the development workflow below
- Ensure all tests pass
- Follow existing code style
- Add documentation for new features

## 🔄 Development Workflow

### 1. Fork & Clone
```bash
git clone https://github.com/yourusername/teaserfly-react.git
cd teaserfly-react
git remote add upstream https://github.com/fsgiven/teaserfly-react.git
```

### 2. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Make Changes
- Follow existing code patterns
- Add TypeScript types for new components
- Use React.memo for performance optimization
- Add comprehensive JSDoc comments

### 4. Test Your Changes
```bash
npm run lint          # Check code style
npm run build         # Test production build
npm run dev           # Test in development
```

### 5. Commit Changes
```bash
git add .
git commit -m "feat: add new template family for Premier League"
```

#### Commit Message Format
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `perf:` - Performance improvements
- `test:` - Test additions/changes
- `chore:` - Build process or auxiliary tool changes

### 6. Push & Create PR
```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## 📁 Project Structure Guidelines

### Adding New Templates
```
src/components/
├── NewTemplateFamily.tsx     # Main template component
├── NewTemplateSpecial.tsx    # Optional special variant
└── shared/                   # Shared components if needed
```

### Adding New Assets
```
public/
├── new-league/              # New template family assets
│   ├── team1.svg           # Consistent naming
│   ├── team2.svg
│   └── ...
└── icons/new-family/        # Additional icons if needed
```

### Adding New Hooks
```
src/hooks/
├── useNewFeature.ts         # Business logic
└── useNewAssetLoader.ts     # Asset management
```

## 🎨 Code Style Guidelines

### TypeScript
- Use strict TypeScript configuration
- Define interfaces for all props
- Use proper typing for event handlers
- Avoid `any` type - use proper types or `unknown`

### React Components
```tsx
interface ComponentProps {
  /** Clear description of the prop */
  propName: string;
  /** Optional prop with default */
  optionalProp?: boolean;
}

/**
 * Component description with features listed.
 * 
 * Features:
 * - Feature 1
 * - Feature 2
 * 
 * @param props - Component properties
 * @returns Rendered component
 */
export const Component: React.FC<ComponentProps> = React.memo(({ 
  propName, 
  optionalProp = false 
}) => {
  // Component implementation
});

Component.displayName = 'Component';
```

### CSS Classes
- Use consistent naming conventions
- Follow existing patterns for layout classes
- Use semantic class names
- Consider responsive design implications

## 🧪 Testing Guidelines

### Manual Testing Checklist
- [ ] Test all color variants
- [ ] Test with different URL parameters
- [ ] Test error handling (missing assets)
- [ ] Test in different browsers
- [ ] Test responsive behavior
- [ ] Verify accessibility

### URL Parameter Testing
```bash
# Test each template family
http://localhost:5173/#?h=Test&t1=FCB&t2=BVB&s=v1&show=123
http://localhost:5173/#?h=Test&emj=freude&s=variant1&show=123

# Test error cases
http://localhost:5173/#?h=Test&t1=INVALID&t2=INVALID&s=v1
http://localhost:5173/#?h=Test&emj=invalid&s=variant1
```

## 📖 Documentation

### Component Documentation
- Add comprehensive JSDoc comments
- Document all props with descriptions
- Include usage examples
- List available options/variants

### README Updates
- Update feature lists for new capabilities
- Add new URL parameter documentation
- Include new asset information
- Update examples with new templates

## ❗ Important Guidelines

### Asset Management
- **SVG for logos**: Scalable and smaller file size
- **PNG for emojis**: Better for detailed images
- **Consistent naming**: lowercase, descriptive names
- **Optimize file sizes**: Compress images appropriately

### Performance
- Use `React.memo` for components
- Use `useMemo` for expensive calculations
- Implement proper error boundaries
- Consider lazy loading for large template families

### Accessibility
- Include proper alt text for images
- Use semantic HTML elements
- Ensure good color contrast
- Support keyboard navigation

### Browser Support
- Modern browsers (ES2020+)
- No IE support required
- Test in Chrome, Firefox, Safari, Edge

## 🚫 What Not to Do

- Don't break existing URL parameter compatibility
- Don't commit large binary assets without optimization
- Don't remove existing template families without discussion
- Don't introduce breaking changes without major version bump
- Don't commit sensitive information or API keys

## 🆘 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **GitHub Discussions**: For questions and general discussion
- **Code Reviews**: All PRs get reviewed before merging

## 📜 License

By contributing to Teaserfly React, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to Teaserfly React! 🙏