# Contributing to Travllr

Thank you for your interest in contributing to Travllr! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 20 or higher
- Git
- PostgreSQL (for local development)
- Code editor (VS Code recommended)

### Development Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/travllr.git`
3. Install dependencies: `npm install`
4. Copy environment variables: `cp .env.example .env`
5. Start development server: `npm run dev`

## 📋 How to Contribute

### Reporting Bugs
1. Check if the bug has already been reported
2. Create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details

### Suggesting Features
1. Check if the feature has been requested
2. Create a new issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Potential implementation approach

### Code Contributions

#### Branch Naming
- `feature/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `docs/update-description` - Documentation updates
- `refactor/component-name` - Code refactoring

#### Commit Messages
Follow conventional commits format:
```
type(scope): description

feat(auth): add user authentication
fix(api): resolve flight search error
docs(readme): update installation instructions
```

#### Pull Request Process
1. Create a feature branch from `main`
2. Make your changes
3. Ensure all tests pass: `npm run test`
4. Run type checking: `npm run type-check`
5. Run linting: `npm run lint`
6. Update documentation if needed
7. Create a pull request with:
   - Clear title and description
   - Link to related issues
   - Screenshots for UI changes

## 🏗️ Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow existing naming conventions
- Use functional components with hooks
- Add proper type annotations
- Write meaningful comments

### Component Guidelines
- Keep components small and focused
- Use TypeScript interfaces for props
- Handle loading and error states
- Add proper accessibility attributes
- Use semantic HTML elements

### API Guidelines
- Follow RESTful conventions
- Use proper HTTP status codes
- Validate input with Zod schemas
- Handle errors gracefully
- Add proper documentation

### Database Guidelines
- Use Drizzle ORM for database operations
- Create migrations for schema changes
- Add proper indexes for performance
- Validate data at the database level

## 🧪 Testing

### Unit Tests
- Write tests for utility functions
- Test component props and state
- Mock external dependencies
- Aim for good test coverage

### Integration Tests
- Test API endpoints
- Test database operations
- Test user workflows

### E2E Tests
- Test critical user paths
- Test cross-browser compatibility
- Test responsive design

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex algorithms
- Explain business logic
- Add inline comments for clarity

### API Documentation
- Document all endpoints
- Include request/response examples
- Document error responses
- Keep documentation up to date

### User Documentation
- Update README for new features
- Add setup instructions
- Include troubleshooting guides
- Provide usage examples

## 🔧 Tools and Setup

### Recommended VS Code Extensions
- TypeScript Hero
- ESLint
- Prettier
- Auto Rename Tag
- GitLens
- Thunder Client (for API testing)

### Environment Setup
```bash
# Install dependencies
npm install

# Set up pre-commit hooks
npm run prepare

# Run development server
npm run dev
```

## 📦 Release Process

### Version Numbering
Follow semantic versioning (semver):
- MAJOR: Breaking changes
- MINOR: New features (backward compatible)
- PATCH: Bug fixes (backward compatible)

### Release Steps
1. Update version in package.json
2. Update CHANGELOG.md
3. Create release branch
4. Test thoroughly
5. Merge to main
6. Create GitHub release
7. Deploy to production

## 🏷️ Issue Labels

- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements to documentation
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `priority: high` - High priority issues
- `priority: low` - Low priority issues

## 👥 Code Review Guidelines

### For Authors
- Keep PRs small and focused
- Write clear descriptions
- Respond to feedback promptly
- Test your changes thoroughly

### For Reviewers
- Be constructive and helpful
- Focus on code quality and maintainability
- Check for security issues
- Verify tests pass
- Test the changes locally

## 🎯 Performance Guidelines

### Frontend Performance
- Optimize bundle size
- Use code splitting
- Lazy load components
- Optimize images
- Minimize re-renders

### Backend Performance
- Use database indexes
- Optimize queries
- Implement caching
- Use connection pooling
- Monitor performance metrics

## 🔒 Security Guidelines

### General Security
- Validate all user inputs
- Use HTTPS in production
- Keep dependencies updated
- Don't commit secrets
- Follow OWASP guidelines

### Authentication
- Use secure session handling
- Implement proper password policies
- Add rate limiting
- Use CSRF protection

## 📱 Responsive Design

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Guidelines
- Mobile-first approach
- Test on real devices
- Use relative units
- Optimize touch targets

## 🌍 Internationalization

### Future Considerations
- Use translation keys
- Support RTL languages
- Format dates/numbers properly
- Consider cultural differences

## ❓ Getting Help

### Resources
- [Documentation](./docs/)
- [GitHub Discussions](https://github.com/yourusername/travllr/discussions)
- [Discord Community](https://discord.gg/travllr)

### Contact
- Project maintainer: @yourusername
- Email: maintainer@travllr.com

Thank you for contributing to Travllr! 🙏
