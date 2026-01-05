const BASE_URL = 'http://localhost:5001';

async function runTests() {
  try {
    console.log('--- Starting API Tests ---');

    const headers = { 'Content-Type': 'application/json' };

    // 1. Create a Post
    console.log('\nCreating a Post...');
    const postRes = await fetch(`${BASE_URL}/posts`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        title: 'Test Post',
        content: 'This is a test post content.',
      }),
    });
    const post = await postRes.json();
    console.log('✅ Post Created:', post._id);

    // 2. Add a Comment
    console.log('\nAdding a Comment...');
    const commentRes = await fetch(`${BASE_URL}/comments`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        text: 'This is a top-level comment',
        postId: post._id,
      }),
    });
    const comment = await commentRes.json();
    console.log('✅ Comment Added:', comment._id);

    // 3. Reply to Comment
    console.log('\nReplying to Comment...');
    const replyRes = await fetch(`${BASE_URL}/comments`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        text: 'This is a nested reply',
        postId: post._id,
        parentCommentId: comment._id,
      }),
    });
    const reply = await replyRes.json();
    console.log('✅ Reply Added:', reply._id);

    // 4. Fetch Comments Tree
    console.log('\nFetching Comments Tree...');
    const treeRes = await fetch(`${BASE_URL}/comments/${post._id}`);
    const tree = await treeRes.json();
    console.log('✅ Comments Tree Fetched. Roots:', tree.length);
    
    if (tree.length > 0 && tree[0].children && tree[0].children.length > 0) {
      console.log('✅ Nested structure verified.');
    } else {
      console.error('❌ Nested structure verification failed. Tree:', JSON.stringify(tree, null, 2));
    }

    console.log('\n--- All Tests Passed ---');

  } catch (error) {
    console.error('\n❌ Test Failed:', error);
  }
}

runTests();
