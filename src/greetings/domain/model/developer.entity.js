/**
 * Represents a Developer with a first and last name.
 */

export class Developer {
    #firstName;
    #lastName;

    /**
     * Creates a new Developer instance.
     * @param {string} firstName - The developer's first name.
     * @param {string} lastName - The developer's last name.
     */
    constructor(firstName, lastName) {
        this.#firstName = firstName?.trim() || '';
        this.#lastName = lastName?.trim() || '';
    }

    /**
     * Gets the full name of the developer. If either the first or last name is missing, it returns 'Unknown'.
     * @returns {string} The developer's full name or 'Unknown' if not provided.
     */
    get firstName() {
        return this.#firstName;
    }

    get lastName() {
        return this.#lastName;
    }

    get fullName() {
        return this.#firstName && this.#lastName
            ? `${this.#firstName} ${this.#lastName}`
            : 'Unknown';
    }
}