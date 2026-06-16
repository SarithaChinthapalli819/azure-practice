CREATE PROCEDURE [dbo].[GetUsers]
AS
BEGIN
	SELECT Id,UserName,UserEmail,FirstName,LastName FROM Users WITH (NOLOCK)
END