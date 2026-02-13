class Node {
	constructor(value) {
		this.data = value;
		this.next = null;
	}
}

class LinkedListAppend {
	constructor(value){
		this.head = new Node(value)
	}

	append(value){
		let cur = this.head;
		while(cur.next !== null){
			cur = cur.next
		}
		cur.next = new Node(value);
		
	}
	
	
	printAll() {
		let cur = this.head;
		while (cur !== null) {
			console.log(cur.data);
			cur = cur.next;
		}
	}
}


const node = new Node(5);
console.log(node.data + " " + node.next);

const nextNode = new Node(3);
node.next = nextNode;

const linkedList = new LinkedListAppend(5);

console.log(linkedList.head.data);
linkedList.append(12);

// head
// [5] -> [12]
linkedList.append(8);
linkedList.printAll();