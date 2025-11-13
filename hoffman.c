#include <stdio.h>
#include <stdlib.h>

// Structure of a Huffman Node
struct node {
    char ch;
    int freq;
    struct node *left, *right;
};

// Create new node
struct node* newNode(char c, int f) {
    struct node* temp = malloc(sizeof(struct node));
    temp->ch = c;
    temp->freq = f;
    temp->left = temp->right = NULL;
    return temp;
}

// Function to print Huffman codes
void printCodes(struct node* root, int arr[], int top) {
    if (!root) return;

    // Assign 0 to left edge
    if (root->left) {
        arr[top] = 0;
        printCodes(root->left, arr, top + 1);
    }

    // Assign 1 to right edge
    if (root->right) {
        arr[top] = 1;
        printCodes(root->right, arr, top + 1);
    }

    // Reached leaf node → print code
    if (!root->left && !root->right) {
        printf("%c: ", root->ch);
        for (int i = 0; i < top; i++)
            printf("%d", arr[i]);
        printf("\n");
    }
}

// Create Huffman Tree
struct node* buildTree(struct node* nodes[], int size) {
    struct node *left, *right, *temp;

    while (size > 1) {
        // Find two smallest frequencies
        int min1 = 0, min2 = 1;
        if (nodes[min2]->freq < nodes[min1]->freq) {
            int t = min1; min1 = min2; min2 = t;
        }

        for (int i = 2; i < size; i++) {
            if (nodes[i]->freq < nodes[min1]->freq) {
                min2 = min1;
                min1 = i;
            } else if (nodes[i]->freq < nodes[min2]->freq) {
                min2 = i;
            }
        }

        left = nodes[min1];
        right = nodes[min2];

        // Make new parent node
        temp = newNode('$', left->freq + right->freq);
        temp->left = left;
        temp->right = right;

        // Replace min1 with new node, remove min2
        nodes[min1] = temp;
        nodes[min2] = nodes[size - 1];
        size--;
    }

    return nodes[0];
}

// Main function
int main() {
    int n;
    printf("Enter the number of characters: ");
    scanf("%d", &n);

    char chars[n];
    int freq[n];
    // Input characters and their frequencies
    for (int i = 0; i < n; i++) {
        printf("Enter character %d: ", i + 1);
        scanf(" %c", &chars[i]); // note the space before %c
        printf("Enter frequency of %c: ", chars[i]);
        scanf("%d", &freq[i]);
    }
    // Create nodes array
    struct node* nodes[n];
    for (int i = 0; i < n; i++) {
        nodes[i] = newNode(chars[i], freq[i]);
    }
    struct node* root = buildTree(nodes, n);
    int arr[100], top = 0;
    printf("\nHuffman Codes:\n");
    printCodes(root, arr, top);
    return 0;
}
