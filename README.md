# Waku Framework Bug Reproduction

This repository demonstrates a bug in the Waku framework related to segmented routes wrapped with route groups (pathless routes). The issue occurs when attempting to access segmented route parameters.

## Bug Description

When a segmented route is wrapped with a route group (pathless route), the segmented route's parameters cannot be accessed. 

### Steps to Reproduce

1. Clone this repository:
   ```bash
   git clone https://github.com/ugurrdemirel/waku-reproduce-grouped-route
   cd waku-reproduce-grouped-route
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the following URLs:
   - **URL with the bug**: [http://localhost:3000/posts/1](http://localhost:3000/posts/1)
   - **Expected behavior**: [http://localhost:3000/workingExample/1](http://localhost:3000/workingExample/1)

### Observed Behavior

- When visiting `/posts/1`, the segmented route's parameter (`postid`) is not accessible.
- When visiting `/workingExample/1`, the segmented route behaves as expected, and the parameter (`param`) is accessible.

### Expected Behavior

The behavior of `/posts/1` should match `/workingExample/1`, where the segmented route's parameter is accessible.

## Repository Structure

The relevant files for reproducing the bug are:

- `src/pages/index.tsx`: Contains links to the URLs for testing.
- `src/pages/(withSidebar)/posts/[postid].tsx`: Segmented route wrapped with a route group (pathless route).
- `src/pages/workingExample/[param].tsx`: Segmented route without a route group.

## Additional Notes

This bug demonstrates an issue with how the Waku framework handles segmented routes when wrapped with route groups. The expected behavior is that segmented route parameters should remain accessible regardless of whether the route is wrapped with a route group.
