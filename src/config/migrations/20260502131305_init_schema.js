exports.up = function(knex) {
  return knex.schema
    .createTable('users', (table) => {
      table.increments('id').primary();
      table.string('username').notNullable().unique();
      table.string('password').notNullable();
      table.string('role').defaultTo('user');
    })
    .createTable('projects', (table) => {
      table.increments('id').primary();
      table.string('name').notNullable();
      table.integer('owner_id').references('id').inTable('users');
    })
    .createTable('tasks', (table) => {
      table.increments('id').primary();
      table.string('title').notNullable();
      table.text('description');
          // THE LINK: This maps every task to a project ID
      table.integer('project_id')
         .unsigned()
         .references('id')
         .inTable('projects')
         .onDelete('CASCADE'); // If you delete a project, all its tasks are deleted automatically

      table.integer('assigned_to').references('id').inTable('users');
      table.string('status').defaultTo('pending');
    });
};

exports.down = function(knex) {
  return knex.schema.dropTable('tasks').dropTable('projects').dropTable('users');
};