
//                   User Class
class User {
    public id: number;
    public name: string;
    public email: string;

    private password: string;
    protected phone: string;

    private _age!: number;

    constructor(
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
    }

    get age(): number {
        return this._age;
    }

    set age(value: number) {
        if (value < 18 || value > 60) {
            throw new Error("Age must be between 18 and 60");
        }

        this._age = value;
    }

    displayInfo(): void {
        console.log("User ID:", this.id);
        console.log("Name:", this.name);
        console.log("Email:", this.email);
        console.log("Phone:", this.phone);
        console.log("Age:", this.age);
    }
    //   Aggregation – User and NoteBook

    private notebooks: NoteBook[] = [];

    addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }

    removeNotebook(notebook: NoteBook): void {
        this.notebooks = this.notebooks.filter(
            item => item !== notebook
        );
    }

    getNotebooks(): NoteBook[] {
        return this.notebooks;
    }
}
//           2- Admin Class

class Admin extends User {

    manageNotes(
        notebook: NoteBook,
        action: string,
        noteId: number,
        title?: string,
        content?: string,
        author?: User
    ): void {

        if (action === "remove") {
            notebook.removeNote(noteId);
            console.log("Note removed successfully");
        }

        else if (action === "add" && title && content && author) {
            notebook.addNote(noteId, title, content, author);
            console.log("Note added successfully");
        }

        else {
            console.log("Invalid action or missing note information");
        }
    }
}


//                  Note Class
class Note {
    public id: number;
    public title: string;
    public content: string;
    public userId: User;

    constructor(
        id: number,
        title: string,
        content: string,
        userId: User
    ) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }

    preview(): string {
        return this.content.length > 50
            ? this.content.substring(0, 50) + "..."
            : this.content;
    }
}

//             4-NoteBook Class-Composition

class NoteBook {
    private notes: Note[] = [];

    addNote(
        id: number,
        title: string,
        content: string,
        author: User
    ): void {

        const note = new Note(id, title, content, author);

        this.notes.push(note);

        console.log("Note added to notebook");
    }

    removeNote(id: number): void {
        this.notes = this.notes.filter(note => note.id !== id);
    }

    getAllNotes(): Note[] {
        return this.notes;
    }
}


//           7- Generics – Storage Class

class DataStorage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    removeItem(item: T): void {
        this.items = this.items.filter(
            element => element !== item
        );
    }

    getAllItems(): T[] {
        return this.items;
    }
}

//   >> test

const user1 = new User(
    1,
    "Ahmed",
    "ahmed@gmail.com",
    "123456",
    "01012345678",
    25
);

const admin1 = new Admin(
    2,
    "Admin",
    "admin@gmail.com",
    "admin123",
    "01098765432",
    30
);

const notebook1 = new NoteBook();

user1.addNotebook(notebook1);

notebook1.addNote(
    1,
    "First Note",
    " management system.",
    user1
);

notebook1.addNote(
    2,
    "Second Note",
    " testing the system.",
    user1
);

console.log("User Information:");
user1.displayInfo();

console.log("All Notes:");

notebook1.getAllNotes().forEach(note => {
    console.log("Title:", note.title);
    console.log("Preview:", note.preview());
    console.log("Author:", note.userId.name);
});

admin1.manageNotes(notebook1, "remove", 1);

console.log("Notes After Admin Management:");
console.log(notebook1.getAllNotes());

const numberStorage = new DataStorage<number>();

numberStorage.addItem(10);
numberStorage.addItem(20);
numberStorage.addItem(30);

console.log("Stored Numbers:", numberStorage.getAllItems());

const noteStorage = new DataStorage<Note>();

noteStorage.addItem(
    new Note(3, "Test", "Testing generic storage", user1)
);

console.log("Stored Notes:", noteStorage.getAllItems());


//     test age
try {
    const user2 = new User(
        3,
        "amany",
        "amany@gmail.com",
        "123",
        "01000000000",
        15
    );
} catch (error) {
    console.log((error as Error).message);
}