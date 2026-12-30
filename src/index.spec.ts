import { Tree, Node, Graph, Vertex } from './index';

test('should expose Node alongside Tree', () => {
    const tree = new Tree<number>();
    const root = new Node<number>(1, []);
    tree.addNode(root);

    expect(tree.getNode(root.id)).toBe(root);
});

test('should expose Vertex alongside Graph', () => {
    const graph = new Graph<number>();
    const a = new Vertex<number>(1);
    const b = new Vertex<number>(2);
    graph.addVertex(a);
    graph.addVertex(b);
    graph.addEdge(a, b);

    expect(graph.getEdges(a).get(b.id)).toBe(b);
});
